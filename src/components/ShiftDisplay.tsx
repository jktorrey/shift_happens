import { ResponsiveSizes } from '../hooks/useResponsiveSize';

interface ShiftConfig {
  name: string;
  description: string;
  color: string;
}

interface ShiftDisplayProps {
  shift: string | null;
  previousDayShift: string | null;
  nextDayShift: string | null;
  selectedDate: Date;
  isDarkMode: boolean;
  isHighContrast: boolean;
  sizes: ResponsiveSizes;
  shifts?: ShiftConfig[];
  selectedTeam: number | null;
  notificationDays: number;
  getShiftForDate: (date: Date) => string | null;
}

const getShiftColor = (shift: string | null, shifts: ShiftConfig[]) => {
  if (!shift) return 'bg-gray-600';
  const shiftConfig = shifts.find(s => s.name === shift);
  return shiftConfig ? shiftConfig.color : 'bg-gray-600';
};

const getDayOfWeek = (date: Date, isWatch: boolean) => {
  return date.toLocaleDateString('en-US', { weekday: isWatch ? 'short' : 'long' });
};

export default function ShiftDisplay({ 
  shift, 
  previousDayShift, 
  nextDayShift, 
  selectedDate, 
  isDarkMode,
  isHighContrast,
  sizes,
  shifts = [],
  selectedTeam,
  notificationDays,
  getShiftForDate
}: ShiftDisplayProps) {
  // Generate a unique key based on shift values and date to force re-render when they change
  const displayKey = `${shift}-${previousDayShift}-${nextDayShift}-${selectedDate.getTime()}`;
  
  // Check if shift will change within notification period
  const checkShiftChange = () => {
    if (!shift || !selectedTeam) return null;
    
    for (let i = 1; i <= notificationDays; i++) {
      const futureDate = new Date(selectedDate);
      futureDate.setDate(futureDate.getDate() + i);
      const futureShift = getShiftForDate(futureDate);
      
      if (futureShift !== shift) {
        return {
          daysUntilChange: i,
          newShift: futureShift
        };
      }
    }
    
    return null;
  };
  
  const shiftChange = checkShiftChange();
  
  return (
    <div 
      className={`flex-1 flex flex-col items-center ${sizes.shiftAlignment}`} 
      key={displayKey}
      role="region"
      aria-label="Shift information"
    >
      {shift ? (
        <div className="text-center">
          <div className={`flex items-center justify-center ${sizes.gap} ${sizes.sectionMargin}`}>
            {/* Previous Day */}
            <div 
              key={`prev-${previousDayShift}`}
              className={`${sizes.shiftCircleSmall} rounded-full ${getShiftColor(previousDayShift, shifts)} flex items-center justify-center shadow-md ${isHighContrast ? 'opacity-80 ring-2 ring-gray-400' : 'opacity-60'}`}
            >
              <span className={`text-white ${sizes.shiftTextSmall}`}>{previousDayShift}</span>
            </div>
            
            {/* Current Day */}
            <div 
              key={`current-${shift}`}
              className={`${sizes.shiftCircleLarge} rounded-full ${getShiftColor(shift, shifts)} flex items-center justify-center shadow-lg ${isHighContrast ? 'ring-4 ring-offset-2 ring-gray-700' : ''}`}
            >
              <span className={`text-white ${sizes.shiftTextLarge}`}>{shift}</span>
            </div>
            
            {/* Next Day */}
            <div 
              key={`next-${nextDayShift}`}
              className={`${sizes.shiftCircleSmall} rounded-full ${getShiftColor(nextDayShift, shifts)} flex items-center justify-center shadow-md ${isHighContrast ? 'opacity-80 ring-2 ring-gray-400' : 'opacity-60'}`}
            >
              <span className={`text-white ${sizes.shiftTextSmall}`}>{nextDayShift}</span>
            </div>
          </div>
          <p className={`${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')} ${sizes.subtitle}`}>
            {getDayOfWeek(selectedDate, sizes.deviceType === 'watch')}
          </p>
          
          {/* Shift Change Indicator */}
          {shiftChange && (
            <div className={`mt-2 px-3 py-1.5 rounded-full ${isDarkMode ? 'bg-amber-900/30 border border-amber-600/50' : 'bg-amber-100 border border-amber-400'} inline-block`}>
              <p className={`text-xs ${isDarkMode ? 'text-amber-400' : 'text-amber-800'}`}>
                <span className="font-semibold">Shift changes</span> in {shiftChange.daysUntilChange} {shiftChange.daysUntilChange === 1 ? 'day' : 'days'}
                {shiftChange.newShift && (
                  <span> to <span className="font-semibold">{shiftChange.newShift}</span></span>
                )}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center">
          <div className={`${sizes.shiftCircleLarge} rounded-full ${isHighContrast ? (isDarkMode ? 'bg-gray-900 border-2 border-gray-600' : 'bg-gray-300 border-2 border-gray-500') : (isDarkMode ? 'bg-gray-800' : 'bg-gray-200')} flex items-center justify-center ${sizes.sectionMargin}`}>
            <span className={`${isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-gray-600' : 'text-gray-400')} ${sizes.shiftTextLarge}`}>--</span>
          </div>
          <p className={`${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-500' : 'text-gray-600')} ${sizes.subtitle}`}>
            Select a team
          </p>
        </div>
      )}
    </div>
  );
}
