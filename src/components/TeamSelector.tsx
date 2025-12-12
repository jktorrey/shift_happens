import { ResponsiveSizes } from '../hooks/useResponsiveSize';

interface TeamSelectorProps {
  selectedTeam: number | null;
  setSelectedTeam: (team: number) => void;
  isDarkMode: boolean;
  isHighContrast: boolean;
  sizes: ResponsiveSizes;
  teams?: number[];
}

export default function TeamSelector({ selectedTeam, setSelectedTeam, isDarkMode, isHighContrast, sizes, teams = [1, 2, 3, 4] }: TeamSelectorProps) {
  const gridGap = sizes.deviceType === 'watch' ? 'gap-1' : 'gap-2';
  const gridCols = teams.length <= 4 ? 'grid-cols-4' : teams.length <= 6 ? 'grid-cols-3' : 'grid-cols-4';
  
  return (
    <div className={sizes.headerMargin}>
      <p className={`${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')} ${sizes.label} mb-2 text-center`} id="team-label">Team</p>
      <div className={`grid ${gridCols} ${gridGap}`} role="group" aria-labelledby="team-label">
        {teams.map((team) => (
          <button
            key={team}
            onClick={() => setSelectedTeam(team)}
            className={`${sizes.buttonHeight} rounded-2xl transition-all flex items-center justify-center ${sizes.buttonText} ${
              selectedTeam === team
                ? isHighContrast
                  ? 'bg-blue-700 text-white scale-105 ring-2 ring-blue-400'
                  : 'bg-blue-600 text-white scale-105'
                : isHighContrast
                  ? isDarkMode
                    ? 'bg-gray-900 text-white hover:bg-gray-800 border-2 border-gray-600'
                    : 'bg-white text-black hover:bg-gray-100 border-2 border-gray-400'
                  : isDarkMode
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            aria-label={`Team ${team}`}
            aria-pressed={selectedTeam === team}
          >
            {team}
          </button>
        ))}
      </div>
    </div>
  );
}
