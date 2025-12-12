import { Calendar, List } from 'lucide-react';
import { ResponsiveSizes } from '../hooks/useResponsiveSize';
import ShiftLegend from './ShiftLegend';
import ShiftCalendar from './ShiftCalendar';

interface ShiftConfig {
  name: string;
  description: string;
  color: string;
}

interface WidgetContainerProps {
  activeWidget: 'legend' | 'calendar';
  setActiveWidget: (widget: 'legend' | 'calendar') => void;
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

export default function WidgetContainer({
  activeWidget,
  setActiveWidget,
  selectedTeam,
  selectedDate,
  setSelectedDate,
  isDarkMode,
  isHighContrast,
  sizes,
  shifts,
  teamStartDates,
  rotationSchedule,
  weeksInRotation,
  triggerHaptic
}: WidgetContainerProps) {
  if (sizes.deviceType === 'watch') return null;

  const handleWidgetChange = (widget: 'legend' | 'calendar') => {
    triggerHaptic('selection');
    setActiveWidget(widget);
  };

  return (
    <div className="w-full" role="region" aria-label="Information widgets">
      {/* Widget Tabs */}
      <div className="flex items-center justify-center gap-2 mb-2">
        <button
          onClick={() => handleWidgetChange('legend')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${
            activeWidget === 'legend'
              ? 'bg-blue-600 text-white'
              : isHighContrast
              ? isDarkMode
                ? 'bg-gray-800 text-white hover:bg-gray-700'
                : 'bg-gray-200 text-black hover:bg-gray-300'
              : isDarkMode
              ? 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
          }`}
          aria-label="Show shift legend"
          aria-pressed={activeWidget === 'legend'}
        >
          <List size={16} aria-hidden="true" />
          <span>Legend</span>
        </button>
        <button
          onClick={() => handleWidgetChange('calendar')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${
            activeWidget === 'calendar'
              ? 'bg-blue-600 text-white'
              : isHighContrast
              ? isDarkMode
                ? 'bg-gray-800 text-white hover:bg-gray-700'
                : 'bg-gray-200 text-black hover:bg-gray-300'
              : isDarkMode
              ? 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
          }`}
          aria-label="Show shift calendar"
          aria-pressed={activeWidget === 'calendar'}
        >
          <Calendar size={16} aria-hidden="true" />
          <span>Calendar</span>
        </button>
      </div>

      {/* Widget Content */}
      <div className="widget-content">
        {activeWidget === 'legend' && (
          <ShiftLegend
            isDarkMode={isDarkMode}
            isHighContrast={isHighContrast}
            sizes={sizes}
            shifts={shifts}
          />
        )}
        {activeWidget === 'calendar' && (
          <ShiftCalendar
            selectedTeam={selectedTeam}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            isDarkMode={isDarkMode}
            isHighContrast={isHighContrast}
            sizes={sizes}
            shifts={shifts}
            teamStartDates={teamStartDates}
            rotationSchedule={rotationSchedule}
            weeksInRotation={weeksInRotation}
            triggerHaptic={triggerHaptic}
          />
        )}
      </div>
    </div>
  );
}
