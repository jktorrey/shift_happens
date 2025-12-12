import { useRef, useEffect, useState } from 'react';

interface DateWheelPickerProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  onClose: () => void;
  isDarkMode: boolean;
}

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

const generateYears = () => {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let i = currentYear - 5; i <= currentYear + 5; i++) {
    years.push(i);
  }
  return years;
};

const getDaysInMonth = (month: number, year: number) => {
  return new Date(year, month + 1, 0).getDate();
};

export default function DateWheelPicker({ 
  selectedDate, 
  onDateChange, 
  onClose,
  isDarkMode 
}: DateWheelPickerProps) {
  const [month, setMonth] = useState(selectedDate.getMonth());
  const [day, setDay] = useState(selectedDate.getDate());
  const [year, setYear] = useState(selectedDate.getFullYear());
  
  const monthRef = useRef<HTMLDivElement>(null);
  const dayRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLDivElement>(null);

  const YEARS = generateYears();
  const daysInMonth = getDaysInMonth(month, year);
  const DAYS = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  useEffect(() => {
    // Adjust day if it exceeds days in selected month
    if (day > daysInMonth) {
      setDay(daysInMonth);
    }
  }, [month, year, daysInMonth]);

  const handleConfirm = () => {
    const newDate = new Date(year, month, day);
    onDateChange(newDate);
    onClose();
  };

  const WheelColumn = ({ 
    items, 
    selectedIndex, 
    onChange, 
    containerRef 
  }: { 
    items: (string | number)[], 
    selectedIndex: number, 
    onChange: (index: number) => void,
    containerRef: React.RefObject<HTMLDivElement>
  }) => {
    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
      const scrollTop = e.currentTarget.scrollTop;
      const itemHeight = 32; // h-8
      const index = Math.round(scrollTop / itemHeight);
      onChange(Math.max(0, Math.min(items.length - 1, index)));
    };

    useEffect(() => {
      if (containerRef.current) {
        containerRef.current.scrollTop = selectedIndex * 32;
      }
    }, [selectedIndex, containerRef]);

    return (
      <div className="relative h-32 overflow-hidden flex-1">
        {/* Top gradient */}
        <div className={`absolute top-0 left-0 right-0 h-12 ${isDarkMode ? 'bg-gradient-to-b from-black to-transparent' : 'bg-gradient-to-b from-white to-transparent'} pointer-events-none z-10`} />
        
        {/* Selection indicator */}
        <div className="absolute top-12 left-0 right-0 h-8 border-t border-b border-blue-500 pointer-events-none z-10" />
        
        {/* Scrollable list */}
        <div 
          ref={containerRef}
          onScroll={handleScroll}
          className="h-full overflow-y-scroll scrollbar-hide snap-y snap-mandatory"
          style={{ scrollSnapType: 'y mandatory' }}
        >
          {/* Top padding */}
          <div className="h-12" />
          
          {items.map((item, index) => (
            <div
              key={index}
              className={`h-8 flex items-center justify-center snap-center ${
                index === selectedIndex 
                  ? isDarkMode ? 'text-white' : 'text-gray-900'
                  : isDarkMode ? 'text-gray-600' : 'text-gray-400'
              }`}
            >
              {item}
            </div>
          ))}
          
          {/* Bottom padding */}
          <div className="h-12" />
        </div>
        
        {/* Bottom gradient */}
        <div className={`absolute bottom-0 left-0 right-0 h-12 ${isDarkMode ? 'bg-gradient-to-t from-black to-transparent' : 'bg-gradient-to-t from-white to-transparent'} pointer-events-none z-10`} />
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div 
        className={`${isDarkMode ? 'bg-gray-900' : 'bg-white'} rounded-3xl p-4 w-[180px]`}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className={`text-center mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Select Date</h3>
        
        <div className="flex gap-2 mb-3">
          <WheelColumn 
            items={MONTHS}
            selectedIndex={month}
            onChange={setMonth}
            containerRef={monthRef}
          />
          <WheelColumn 
            items={DAYS}
            selectedIndex={day - 1}
            onChange={(index) => setDay(index + 1)}
            containerRef={dayRef}
          />
          <WheelColumn 
            items={YEARS}
            selectedIndex={YEARS.indexOf(year)}
            onChange={(index) => setYear(YEARS[index])}
            containerRef={yearRef}
          />
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className={`flex-1 py-2 rounded-xl ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-900'}`}
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 py-2 rounded-xl bg-blue-600 text-white"
          >
            Set
          </button>
        </div>
      </div>
    </div>
  );
}
