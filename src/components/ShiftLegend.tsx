import { ResponsiveSizes } from '../hooks/useResponsiveSize';

interface ShiftConfig {
  name: string;
  description: string;
  color: string;
}

interface ShiftLegendProps {
  isDarkMode: boolean;
  isHighContrast: boolean;
  sizes: ResponsiveSizes;
  shifts?: ShiftConfig[];
}

export default function ShiftLegend({ isDarkMode, isHighContrast, sizes, shifts }: ShiftLegendProps) {
  if (sizes.deviceType === 'watch') return null;
  if (!shifts) return null;

  return (
    <div className="mt-6" role="region" aria-label="Shift legend">
      <h3 className={`${sizes.label} ${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')} mb-3 text-center`}>
        Shift Legend
      </h3>
      <div className={`${isHighContrast ? (isDarkMode ? 'bg-gray-900 border-2 border-gray-700' : 'bg-gray-200 border-2 border-gray-400') : (isDarkMode ? 'bg-gray-900/50' : 'bg-gray-100/50')} rounded-2xl p-3 space-y-2`}>
        {shifts.map((shift) => (
          <div 
            key={shift.name} 
            className="flex items-center gap-3"
            role="listitem"
            aria-label={`${shift.name}: ${shift.description}`}
          >
            <div 
              className={`w-4 h-4 rounded-full ${shift.color} flex-shrink-0 ${isHighContrast ? 'ring-2 ring-gray-600' : ''}`}
              aria-hidden="true"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <span className={`${isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-white' : 'text-gray-900')} text-sm`}>
                  {shift.name}
                </span>
                <span className={`${isHighContrast ? (isDarkMode ? 'text-gray-300' : 'text-gray-800') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')} text-xs text-right`}>
                  {shift.description}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
