import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ResponsiveSizes } from '../hooks/useResponsiveSize';
import { getShiftForTeamAndDate } from '../App';

interface ShiftConfig {
  name: string;
  description: string;
  color: string;
}

interface ShiftCalendarProps {
  selectedTeam: number | null;
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  isDarkMode: boolean;
  isHighContrast: boolean;
  sizes: ResponsiveSizes;
  shifts?: ShiftConfig[];
  teamStartDates: { [key: number]: Date };
  rotationSchedule: string[];
  weeksInRotation: number;
  triggerHaptic: (pattern?: any) => void;
}

const getShiftColor = (shift: string | null, shifts: ShiftConfig[]) => {
  if (!shift) return 'bg-gray-600';
  const shiftConfig = shifts.find(s => s.name === shift);
  return shiftConfig ? shiftConfig.color : 'bg-gray-600';
};

const getDaysInMonth = (date: Date) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay(); // 0 = Sunday
  
  return { daysInMonth, startingDayOfWeek, year, month };
};

export default function ShiftCalendar({ 
  selectedTeam,
  selectedDate,
  setSelectedDate,
  isDarkMode,
  isHighContrast,
  sizes,
  shifts = [],
  teamStartDates,
  rotationSchedule,
  weeksInRotation,
  triggerHaptic
}: ShiftCalendarProps) {
  // Track the month being viewed (can be different from selectedDate)
  const [viewDate, setViewDate] = useState(selectedDate);

  // Sync viewDate when selectedDate changes from outside
  useEffect(() => {
    if (selectedDate.getMonth() !== viewDate.getMonth() || 
        selectedDate.getFullYear() !== viewDate.getFullYear()) {
      setViewDate(selectedDate);
    }
  }, [selectedDate]);

  if (sizes.deviceType === 'watch') return null;
  if (!shifts) return null;
  if (!selectedTeam) {
    return (
      <div className="mt-4 text-center">
        <p className={`text-sm ${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')}`}>
          Select a team to view the shift calendar
        </p>
      </div>
    );
  }

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(viewDate);
  const monthName = viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  
  // Create array of all calendar cells (including empty ones for alignment)
  const calendarCells = [];
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarCells.push(null);
  }
  
  // Add cells for each day of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const shift = getShiftForTeamAndDate(
      selectedTeam,
      date,
      teamStartDates,
      rotationSchedule,
      weeksInRotation
    );
    calendarCells.push({ day, date, shift });
  }

  const isToday = (date: Date) => {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  };

  const isSelectedDate = (date: Date) => {
    return date.getDate() === selectedDate.getDate() &&
           date.getMonth() === selectedDate.getMonth() &&
           date.getFullYear() === selectedDate.getFullYear();
  };

  const handlePrevMonth = () => {
    triggerHaptic('light');
    const newDate = new Date(viewDate);
    newDate.setMonth(newDate.getMonth() - 1);
    setViewDate(newDate);
  };

  const handleNextMonth = () => {
    triggerHaptic('light');
    const newDate = new Date(viewDate);
    newDate.setMonth(newDate.getMonth() + 1);
    setViewDate(newDate);
  };

  const handleDateClick = (date: Date) => {
    triggerHaptic('selection');
    setSelectedDate(date);
    setViewDate(date);
  };

  return (
    <div className="mt-4" role="region" aria-label="Monthly shift calendar">
      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-2">
        <button
          onClick={handlePrevMonth}
          className={`p-1.5 rounded-lg transition-colors ${
            isDarkMode
              ? 'hover:bg-gray-800 text-gray-400 hover:text-white'
              : 'hover:bg-gray-200 text-gray-600 hover:text-gray-900'
          }`}
          aria-label="Previous month"
        >
          <ChevronLeft size={20} />
        </button>
        <h3 className={`${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')}`}>
          {monthName}
        </h3>
        <button
          onClick={handleNextMonth}
          className={`p-1.5 rounded-lg transition-colors ${
            isDarkMode
              ? 'hover:bg-gray-800 text-gray-400 hover:text-white'
              : 'hover:bg-gray-200 text-gray-600 hover:text-gray-900'
          }`}
          aria-label="Next month"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className={`${isHighContrast ? (isDarkMode ? 'bg-gray-900 border-2 border-gray-700' : 'bg-gray-200 border-2 border-gray-400') : (isDarkMode ? 'bg-gray-900/50' : 'bg-gray-100/50')} rounded-2xl p-3 max-h-[280px] overflow-y-auto`}>
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-1 mb-1.5">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
            <div
              key={index}
              className={`text-center text-xs ${isHighContrast ? (isDarkMode ? 'text-gray-300' : 'text-gray-800') : (isDarkMode ? 'text-gray-500' : 'text-gray-600')}`}
              aria-label={['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][index]}
            >
              {day}
            </div>
          ))}
        </div>
        
        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {calendarCells.map((cell, index) => {
            if (!cell) {
              return <div key={`empty-${index}`} className="w-7 h-7" aria-hidden="true" />;
            }
            
            const { day, date, shift } = cell;
            const shiftColor = getShiftColor(shift, shifts);
            const today = isToday(date);
            const selected = isSelectedDate(date);
            
            return (
              <button
                key={day}
                onClick={() => handleDateClick(date)}
                className={`w-7 h-7 rounded-md flex items-center justify-center text-xs relative ${shiftColor} ${
                  today ? (isDarkMode ? 'ring-2 ring-white' : 'ring-2 ring-gray-900') : ''
                } ${
                  selected ? 'ring-2 ring-blue-500' : ''
                } transition-transform hover:scale-105 cursor-pointer`}
                aria-label={`${date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}, ${shift || 'No shift'}. Click to select this date.`}
              >
                <span className={`${isHighContrast ? 'text-white font-bold' : 'text-white'} relative z-10`}>
                  {day}
                </span>
                {today && (
                  <div className={`absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full ${isDarkMode ? 'bg-white' : 'bg-gray-900'}`} aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
        
        {/* Legend */}
        <div className={`mt-2.5 pt-2.5 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-300'}`}>
          <div className="flex items-center justify-center gap-3 flex-wrap text-xs">
            <div className="flex items-center gap-1.5">
              <div className={`w-3 h-3 rounded ring-2 ${isDarkMode ? 'ring-white' : 'ring-gray-900'}`} aria-hidden="true" />
              <span className={isHighContrast ? (isDarkMode ? 'text-gray-300' : 'text-gray-800') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')}>
                Today
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded ring-2 ring-blue-500" aria-hidden="true" />
              <span className={isHighContrast ? (isDarkMode ? 'text-gray-300' : 'text-gray-800') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')}>
                Selected
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
