import React, { useState } from 'react';
import { useAppConfig } from '../contexts/AppConfigContext';
import { ArrowLeft, Plus, Trash2, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { ScrollArea } from './ui/scroll-area';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { EnhancedCalendar } from './EnhancedCalendar';

interface SettingsProps {
  onBack: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  isHighContrast: boolean;
  toggleHighContrast: () => void;
  fontSize: string;
  updateFontSize: (size: any) => void;
  hapticEnabled: boolean;
  toggleHaptic: () => void;
  triggerHaptic: (pattern?: any) => void;
  colorBlindMode: string;
  updateColorBlindMode: (mode: any) => void;
  availableColors: any[];
  sizes: any;
  notificationDays: number;
  updateNotificationDays: (days: number) => void;
  minNotificationDays: number;
  maxNotificationDays: number;
}

const SHIFT_COLORS = [
  { name: 'Purple', value: 'bg-purple-600' },
  { name: 'Indigo', value: 'bg-indigo-600' },
  { name: 'Blue', value: 'bg-blue-600' },
  { name: 'Cyan', value: 'bg-cyan-600' },
  { name: 'Teal', value: 'bg-teal-600' },
  { name: 'Green', value: 'bg-green-600' },
  { name: 'Lime', value: 'bg-lime-600' },
  { name: 'Amber', value: 'bg-amber-600' },
  { name: 'Orange', value: 'bg-orange-600' },
  { name: 'Red', value: 'bg-red-600' },
  { name: 'Pink', value: 'bg-pink-600' },
  { name: 'Rose', value: 'bg-rose-600' },
];

export default function Settings({ onBack, isDarkMode, toggleTheme, isHighContrast, toggleHighContrast, fontSize, updateFontSize, hapticEnabled, toggleHaptic, triggerHaptic, colorBlindMode, updateColorBlindMode, availableColors, sizes, notificationDays, updateNotificationDays, minNotificationDays, maxNotificationDays }: SettingsProps) {
  const { config, updateTeams, updateTeamStartDate, updateShifts, updateWeeksInRotation, updateRotationSchedule, resetToDefaults } = useAppConfig();
  const [activePopover, setActivePopover] = useState<number | null>(null);
  const [selectedWeeks, setSelectedWeeks] = useState<number[]>([]);

  const handleAddTeam = () => {
    if (config.teams.length < 8) {
      const newTeamNumber = Math.max(...config.teams) + 1;
      updateTeams([...config.teams, newTeamNumber]);
    }
  };

  const handleRemoveTeam = (team: number) => {
    if (config.teams.length > 1) {
      updateTeams(config.teams.filter(t => t !== team));
    }
  };

  const handleAddShift = () => {
    if (config.shifts.length < 6) {
      const newShift = {
        name: `Shift${config.shifts.length + 1}`,
        description: 'New shift',
        color: SHIFT_COLORS[config.shifts.length % SHIFT_COLORS.length].value,
      };
      updateShifts([...config.shifts, newShift]);
    }
  };

  const handleRemoveShift = (index: number) => {
    if (config.shifts.length > 2) {
      updateShifts(config.shifts.filter((_, i) => i !== index));
    }
  };

  const handleShiftNameChange = (index: number, name: string) => {
    // Allow alphanumeric and limited special characters, max 15 chars
    const sanitized = name.replace(/[^a-zA-Z0-9\s\-_]/g, '').slice(0, 15);
    const newShifts = [...config.shifts];
    newShifts[index] = { ...newShifts[index], name: sanitized };
    updateShifts(newShifts);
  };

  const handleShiftDescriptionChange = (index: number, description: string) => {
    // Allow alphanumeric and limited special characters, max 15 chars
    const sanitized = description.replace(/[^a-zA-Z0-9\s\-_]/g, '').slice(0, 15);
    const newShifts = [...config.shifts];
    newShifts[index] = { ...newShifts[index], description: sanitized };
    updateShifts(newShifts);
  };

  const handleShiftColorChange = (index: number, color: string) => {
    const newShifts = [...config.shifts];
    newShifts[index] = { ...newShifts[index], color };
    updateShifts(newShifts);
  };

  const handleWeeksChange = (weeks: number) => {
    const clamped = Math.max(1, Math.min(52, weeks));
    updateWeeksInRotation(clamped);
  };

  const handleScheduleDayChange = (dayIndex: number, shiftName: string) => {
    const newSchedule = [...config.rotationSchedule];
    newSchedule[dayIndex] = shiftName;
    updateRotationSchedule(newSchedule);
  };

  const getWeekDays = (weekIndex: number) => {
    const startIndex = weekIndex * 7;
    return config.rotationSchedule.slice(startIndex, startIndex + 7);
  };

  const setWeekDays = (weekIndex: number, days: string[]) => {
    const newSchedule = [...config.rotationSchedule];
    const startIndex = weekIndex * 7;
    for (let i = 0; i < 7; i++) {
      newSchedule[startIndex + i] = days[i];
    }
    updateRotationSchedule(newSchedule);
  };

  const getDayName = (index: number) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[index];
  };

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div className={`${sizes.headerMargin} flex flex-col items-center`}>
        <div className="w-full flex items-center justify-between mb-1">
          <button
            onClick={onBack}
            className={`${sizes.buttonHeight} ${sizes.buttonHeight} flex items-center justify-center rounded-full ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-200'} transition-colors`}
            aria-label="Go back to main screen"
          >
            <ArrowLeft size={sizes.iconSize} className={isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-white' : 'text-gray-900')} aria-hidden="true" />
          </button>
          <h1 className={`${sizes.title} ${isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-white' : 'text-gray-900')}`}>
            Settings
          </h1>
          <div className={sizes.buttonHeight} aria-hidden="true" />
        </div>
        <p className={`${sizes.subtitle} ${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')} text-center`}>
          Changes are saved automatically
        </p>
      </div>

      {/* Settings Content */}
      <ScrollArea className="flex-1" style={{ height: 'calc(100vh - 200px)', maxHeight: '100%' }}>
        <div className="space-y-4 pr-3 pb-4">
          {/* Appearance Section */}
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="appearance" className={`${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
              <AccordionTrigger className={`${sizes.label} ${isHighContrast ? (isDarkMode ? 'text-white hover:text-gray-200' : 'text-black hover:text-gray-800') : (isDarkMode ? 'text-white hover:text-gray-300' : 'text-gray-900 hover:text-gray-600')}`}>
                Appearance
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3">
                  <div className={`flex items-center justify-between p-3 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                    <Label htmlFor="dark-mode" className={`text-sm ${isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-gray-300' : 'text-gray-700')}`}>
                      Dark Mode
                    </Label>
                    <Switch
                      id="dark-mode"
                      checked={isDarkMode}
                      onCheckedChange={(checked) => {
                        triggerHaptic('light');
                        toggleTheme();
                      }}
                      aria-label={`Toggle dark mode, currently ${isDarkMode ? 'on' : 'off'}`}
                    />
                  </div>
                  
                  <div className={`flex items-center justify-between p-3 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                    <div className="flex flex-col gap-1">
                      <Label htmlFor="haptic-feedback" className={`text-sm ${isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-gray-300' : 'text-gray-700')}`}>
                        Haptic Feedback
                      </Label>
                      <span className={`text-xs ${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-500' : 'text-gray-600')}`}>
                        Vibrate on interactions
                      </span>
                    </div>
                    <Switch
                      id="haptic-feedback"
                      checked={hapticEnabled}
                      onCheckedChange={(checked) => {
                        // Give feedback before toggling so user can feel it before potentially turning it off
                        if (!hapticEnabled) {
                          triggerHaptic('medium');
                        }
                        toggleHaptic();
                      }}
                      aria-label={`Toggle haptic feedback, currently ${hapticEnabled ? 'on' : 'off'}`}
                    />
                  </div>

                  <div className={`flex items-center justify-between p-3 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                    <div className="flex flex-col gap-1">
                      <Label htmlFor="high-contrast" className={`text-sm ${isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-gray-300' : 'text-gray-700')}`}>
                        High Contrast
                      </Label>
                      <span className={`text-xs ${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-500' : 'text-gray-600')}`}>
                        Improve text visibility
                      </span>
                    </div>
                    <Switch
                      id="high-contrast"
                      checked={isHighContrast}
                      onCheckedChange={(checked) => {
                        triggerHaptic('light');
                        toggleHighContrast();
                      }}
                      aria-label={`Toggle high contrast mode, currently ${isHighContrast ? 'on' : 'off'}`}
                    />
                  </div>

                  <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                    <Label htmlFor="font-size" className={`text-sm ${isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-gray-300' : 'text-gray-700')} mb-2 block`}>
                      Font Size
                    </Label>
                    <div className="grid grid-cols-2 gap-2">
                      {['small', 'medium', 'large', 'extra-large'].map((size) => (
                        <button
                          key={size}
                          onClick={() => {
                            triggerHaptic('selection');
                            updateFontSize(size);
                          }}
                          className={`px-3 py-2 rounded-lg text-sm capitalize transition-all ${
                            fontSize === size
                              ? 'bg-blue-600 text-white'
                              : isDarkMode
                              ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                          aria-label={`Set font size to ${size}`}
                          aria-pressed={fontSize === size}
                        >
                          {size === 'extra-large' ? 'XL' : size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                    <Label htmlFor="color-blind-mode" className={`text-sm ${isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-gray-300' : 'text-gray-700')} mb-2 block`}>
                      Color Blind Mode
                    </Label>
                    <div className="space-y-2">
                      {[
                        { value: 'none', label: 'Default', description: 'Standard color palette' },
                        { value: 'deuteranopia', label: 'Deuteranopia', description: 'Red-green color blindness' },
                        { value: 'protanopia', label: 'Protanopia', description: 'Red-green color blindness' },
                        { value: 'tritanopia', label: 'Tritanopia', description: 'Blue-yellow color blindness' }
                      ].map((mode) => (
                        <button
                          key={mode.value}
                          onClick={() => {
                            triggerHaptic('selection');
                            updateColorBlindMode(mode.value);
                          }}
                          className={`w-full px-3 py-2 rounded-lg text-sm text-left transition-all ${
                            colorBlindMode === mode.value
                              ? 'bg-blue-600 text-white'
                              : isDarkMode
                              ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                          aria-label={`Set color blind mode to ${mode.label} - ${mode.description}`}
                          aria-pressed={colorBlindMode === mode.value}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Notifications Section */}
            <AccordionItem value="notifications" className={`${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
              <AccordionTrigger className={`${sizes.label} ${isHighContrast ? (isDarkMode ? 'text-white hover:text-gray-200' : 'text-black hover:text-gray-800') : (isDarkMode ? 'text-white hover:text-gray-300' : 'text-gray-900 hover:text-gray-600')}`}>
                Notifications
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3">
                  <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                    <div className="flex flex-col gap-2 mb-3">
                      <Label htmlFor="notification-days" className={`text-sm ${isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-gray-300' : 'text-gray-700')}`}>
                        Shift Change Alert
                      </Label>
                      <span className={`text-xs ${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-500' : 'text-gray-600')}`}>
                        Highlight upcoming shift changes
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <input
                          id="notification-days"
                          type="range"
                          min={minNotificationDays}
                          max={maxNotificationDays}
                          value={notificationDays}
                          onChange={(e) => {
                            triggerHaptic('selection');
                            updateNotificationDays(parseInt(e.target.value, 10));
                          }}
                          className="flex-1 h-2 rounded-lg appearance-none cursor-pointer bg-gray-700"
                          style={{
                            background: isDarkMode 
                              ? `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((notificationDays - minNotificationDays) / (maxNotificationDays - minNotificationDays)) * 100}%, #374151 ${((notificationDays - minNotificationDays) / (maxNotificationDays - minNotificationDays)) * 100}%, #374151 100%)`
                              : `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((notificationDays - minNotificationDays) / (maxNotificationDays - minNotificationDays)) * 100}%, #d1d5db ${((notificationDays - minNotificationDays) / (maxNotificationDays - minNotificationDays)) * 100}%, #d1d5db 100%)`
                          }}
                          aria-label={`Set shift change notification to ${notificationDays} days in advance`}
                        />
                        <span className={`text-sm min-w-[60px] text-right ${isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-gray-300' : 'text-gray-700')}`}>
                          {notificationDays} {notificationDays === 1 ? 'day' : 'days'}
                        </span>
                      </div>
                      <div className={`text-xs ${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-500' : 'text-gray-600')}`}>
                        Shows visual indicator when shift changes within {notificationDays} days
                      </div>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Teams Section */}
            <AccordionItem value="teams" className={`${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
              <AccordionTrigger className={`${sizes.label} ${isHighContrast ? (isDarkMode ? 'text-white hover:text-gray-200' : 'text-black hover:text-gray-800') : (isDarkMode ? 'text-white hover:text-gray-300' : 'text-gray-900 hover:text-gray-600')}`}>
                Teams ({config.teams.length})
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3">
                  {config.teams.map(team => (
                    <div key={team} className={`flex items-center gap-2 p-3 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                      <div className="flex-1">
                        <Label className={`text-sm ${isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-gray-300' : 'text-gray-700')}`}>
                          Team {team}
                        </Label>
                        <Popover open={activePopover === team} onOpenChange={(open) => setActivePopover(open ? team : null)}>
                          <PopoverTrigger asChild>
                            <button className={`mt-1 w-full text-left px-3 py-2 rounded-lg text-sm ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-white hover:bg-gray-50 text-gray-900'} flex items-center gap-2`}>
                              <Calendar size={14} />
                              {config.teamStartDates[team]?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </button>
                          </PopoverTrigger>
                          <PopoverContent className={`w-auto p-0 ${isDarkMode ? 'dark bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
                            <EnhancedCalendar
                              mode="single"
                              selected={config.teamStartDates[team]}
                              onSelect={(date) => {
                                if (date) {
                                  updateTeamStartDate(team, date);
                                  setActivePopover(null);
                                }
                              }}
                              initialFocus
                              isDarkMode={isDarkMode}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <button
                        onClick={() => handleRemoveTeam(team)}
                        disabled={config.teams.length <= 1}
                        className={`p-2 rounded-lg ${
                          config.teams.length <= 1
                            ? 'opacity-50 cursor-not-allowed'
                            : isDarkMode ? 'hover:bg-gray-700 text-red-400' : 'hover:bg-gray-200 text-red-600'
                        }`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                  <Button
                    onClick={handleAddTeam}
                    disabled={config.teams.length >= 8}
                    className="w-full"
                    variant={isDarkMode ? 'secondary' : 'outline'}
                  >
                    <Plus size={16} className="mr-2" />
                    Add Team
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Shifts Section */}
            <AccordionItem value="shifts" className={`${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
              <AccordionTrigger className={`${sizes.label} ${isHighContrast ? (isDarkMode ? 'text-white hover:text-gray-200' : 'text-black hover:text-gray-800') : (isDarkMode ? 'text-white hover:text-gray-300' : 'text-gray-900 hover:text-gray-600')}`}>
                Shifts ({config.shifts.length})
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3">
                  {config.shifts.map((shift, index) => (
                    <div key={index} className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'} space-y-2`}>
                      <div className="flex items-center gap-2">
                        <Input
                          value={shift.name}
                          onChange={(e) => handleShiftNameChange(index, e.target.value)}
                          placeholder="Shift name"
                          maxLength={15}
                          className={`flex-1 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                        />
                        <button
                          onClick={() => handleRemoveShift(index)}
                          disabled={config.shifts.length <= 2}
                          className={`p-2 rounded-lg ${
                            config.shifts.length <= 2
                              ? 'opacity-50 cursor-not-allowed'
                              : isDarkMode ? 'hover:bg-gray-700 text-red-400' : 'hover:bg-gray-200 text-red-600'
                          }`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <Input
                        value={shift.description}
                        onChange={(e) => handleShiftDescriptionChange(index, e.target.value)}
                        placeholder="Description"
                        maxLength={15}
                        className={`${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                      />
                      <div className="flex gap-2 flex-wrap">
                        {availableColors.map(color => (
                          <button
                            key={color.value}
                            onClick={() => handleShiftColorChange(index, color.value)}
                            className={`w-8 h-8 rounded-full ${color.value} ${
                              shift.color === color.value 
                                ? isDarkMode 
                                  ? 'ring-2 ring-offset-2 ring-white' 
                                  : 'ring-2 ring-offset-2 ring-gray-900'
                                : ''
                            }`}
                            title={color.name}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                  <Button
                    onClick={handleAddShift}
                    disabled={config.shifts.length >= 6}
                    className="w-full"
                    variant={isDarkMode ? 'secondary' : 'outline'}
                  >
                    <Plus size={16} className="mr-2" />
                    Add Shift
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Rotation Length Section */}
            <AccordionItem value="rotation" className={`${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
              <AccordionTrigger className={`${sizes.label} ${isHighContrast ? (isDarkMode ? 'text-white hover:text-gray-200' : 'text-black hover:text-gray-800') : (isDarkMode ? 'text-white hover:text-gray-300' : 'text-gray-900 hover:text-gray-600')}`}>
                Rotation Length
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2">
                  <Label className={`text-sm ${isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-gray-300' : 'text-gray-700')}`}>
                    Weeks in rotation: {config.weeksInRotation}
                  </Label>
                  <Input
                    type="number"
                    min={1}
                    max={52}
                    value={config.weeksInRotation}
                    onChange={(e) => handleWeeksChange(parseInt(e.target.value) || 1)}
                    className={`${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                  <p className={`text-xs ${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')}`}>
                    Total days: {config.weeksInRotation * 7}
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Rotation Schedule Section */}
            <AccordionItem value="schedule" className={`${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
              <AccordionTrigger className={`${sizes.label} ${isHighContrast ? (isDarkMode ? 'text-white hover:text-gray-200' : 'text-black hover:text-gray-800') : (isDarkMode ? 'text-white hover:text-gray-300' : 'text-gray-900 hover:text-gray-600')}`}>
                Rotation Schedule
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3">
                  {/* Week Selection */}
                  <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                    <Label className={`text-sm mb-2 block ${isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-gray-300' : 'text-gray-700')}`}>
                      Select weeks to edit:
                    </Label>
                    <div className="flex flex-wrap gap-2">
                      {Array.from({ length: config.weeksInRotation }).map((_, weekIndex) => {
                        const isSelected = selectedWeeks.includes(weekIndex);
                        return (
                          <button
                            key={weekIndex}
                            onClick={() => {
                              if (isSelected) {
                                setSelectedWeeks(selectedWeeks.filter(w => w !== weekIndex));
                              } else {
                                setSelectedWeeks([...selectedWeeks, weekIndex].sort((a, b) => a - b));
                              }
                            }}
                            className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                              isSelected
                                ? isDarkMode 
                                  ? 'bg-blue-600 text-white' 
                                  : 'bg-blue-500 text-white'
                                : isDarkMode
                                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                  : 'bg-white text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            Week {weekIndex + 1}
                          </button>
                        );
                      })}
                    </div>
                    {selectedWeeks.length > 0 && (
                      <div className="mt-2 flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedWeeks(Array.from({ length: config.weeksInRotation }, (_, i) => i))}
                          className="text-xs"
                        >
                          Select All
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedWeeks([])}
                          className="text-xs"
                        >
                          Clear
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Week Details */}
                  {selectedWeeks.length === 0 && (
                    <p className={`text-sm text-center py-4 ${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-500' : 'text-gray-600')}`}>
                      Select one or more weeks above to edit their schedules
                    </p>
                  )}
                  {selectedWeeks.map((weekIndex) => (
                    <div key={weekIndex} className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                      <Label className={`text-sm mb-2 block ${isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-gray-300' : 'text-gray-700')}`}>
                        Week {weekIndex + 1}
                      </Label>
                      <div className="grid grid-cols-7 gap-1">
                        {getWeekDays(weekIndex).map((shift, dayIndex) => (
                          <div key={dayIndex} className="flex flex-col items-center gap-1">
                            <span className={`text-xs ${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')}`}>
                              {getDayName(dayIndex)}
                            </span>
                            <select
                              value={shift}
                              onChange={(e) => handleScheduleDayChange(weekIndex * 7 + dayIndex, e.target.value)}
                              className={`w-full text-xs p-1 rounded ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                            >
                              {config.shifts.map(s => (
                                <option key={s.name} value={s.name}>
                                  {s.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Reset Button */}
          <Button
            onClick={resetToDefaults}
            variant="destructive"
            className="w-full"
          >
            Reset to Defaults
          </Button>
        </div>
      </ScrollArea>
    </div>
  );
}
