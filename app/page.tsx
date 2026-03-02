'use client';

import React, { useState } from 'react';
import { 
  Sun, 
  Moon, 
  Monitor, 
  Check, 
  Play, 
  Image as ImageIcon, 
  RotateCcw 
} from 'lucide-react';

// --- Types & Interfaces ---

type ThemeOption = 'auto' | 'light' | 'dark';

interface ToggleState {
  reduceMotion: boolean;
  autoPlay: boolean;
  highQuality: boolean;
}

interface ColorOption {
  id: string;
  hex: string;
  twRing: string; // Tailwind class for the ring color
}

// --- Data Configuration ---

const COLORS: ColorOption[] = [
  { id: 'red', hex: '#EF4444', twRing: 'ring-[#EF4444]' },
  { id: 'yellow', hex: '#EAB308', twRing: 'ring-[#EAB308]' },
  { id: 'green', hex: '#22C55E', twRing: 'ring-[#22C55E]' },
  { id: 'blue', hex: '#6366F1', twRing: 'ring-[#6366F1]' },
  { id: 'pink', hex: '#EC4899', twRing: 'ring-[#EC4899]' },
];

export default function AppearanceSettings() {
  // --- State Management ---
  
  const [selectedTheme, setSelectedTheme] = useState<ThemeOption>('light');
  const [selectedColor, setSelectedColor] = useState<string>('blue');
  const [toggles, setToggles] = useState<ToggleState>({
    reduceMotion: true,
    autoPlay: true,
    highQuality: false,
  });

  // --- Handlers ---

  const handleToggle = (key: keyof ToggleState) => {
    setToggles((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleReset = () => {
    setSelectedTheme('light');
    setSelectedColor('blue');
    setToggles({
      reduceMotion: true,
      autoPlay: true,
      highQuality: false,
    });
  };

  // --- Render Helpers ---

  // Helper to render the mini UI preview inside theme cards
  const renderThemePreview = (type: ThemeOption) => {
    if (type === 'light') {
      return (
        <div className="w-full h-full bg-gray-100 rounded p-2 flex flex-col gap-1.5 overflow-hidden">
          <div className="w-3/4 h-2 bg-white rounded-sm shadow-sm" />
          <div className="flex gap-1">
            <div className="w-1/3 h-8 bg-white rounded-sm shadow-sm" />
            <div className="w-2/3 h-8 bg-white rounded-sm shadow-sm" />
          </div>
          <div className="w-full h-4 bg-white rounded-sm shadow-sm" />
        </div>
      );
    }
    if (type === 'dark') {
      return (
        <div className="w-full h-full bg-gray-800 rounded p-2 flex flex-col gap-1.5 overflow-hidden">
          <div className="w-3/4 h-2 bg-gray-600 rounded-sm" />
          <div className="flex gap-1">
            <div className="w-1/3 h-8 bg-gray-600 rounded-sm" />
            <div className="w-2/3 h-8 bg-gray-600 rounded-sm" />
          </div>
          <div className="w-full h-4 bg-gray-600 rounded-sm" />
        </div>
      );
    }
    // Auto (Split view)
    return (
      <div className="w-full h-full rounded flex overflow-hidden border border-gray-200">
        <div className="w-1/2 h-full bg-gray-100 p-1.5 flex flex-col gap-1">
          <div className="w-full h-1.5 bg-white rounded-sm shadow-sm" />
          <div className="w-2/3 h-4 bg-white rounded-sm shadow-sm" />
        </div>
        <div className="w-1/2 h-full bg-gray-800 p-1.5 flex flex-col gap-1">
          <div className="w-full h-1.5 bg-gray-600 rounded-sm" />
          <div className="w-2/3 h-4 bg-gray-600 rounded-sm" />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center sm:p-4 font-sans">
      {/* Card Container */}
      <div className="bg-white sm:rounded-xl sm:shadow-md w-full sm:max-w-md p-6 space-y-8 min-h-screen sm:min-h-0">
        
        {/* Section 1: Header */}
        <header>
          <h1 className="text-xl font-bold text-gray-800">Appearance</h1>
          <p className="text-sm text-gray-400 mt-1">
            Set or customize your preferences for the system
          </p>
        </header>

        {/* Section 2: Language */}
        <section className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-gray-700">Language</h2>
            <p className="text-xs text-gray-400 mt-0.5">Select the language of the platform</p>
          </div>
          <select 
            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            defaultValue="English"
          >
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
            <option value="French">French</option>
          </select>
        </section>

        {/* Section 3: Interface Theme */}
        <section>
          <div className="mb-3">
            <h2 className="font-semibold text-gray-700">Interface theme</h2>
            <p className="text-xs text-gray-400 mt-0.5">Customize your application appearance</p>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            {(['auto', 'light', 'dark'] as ThemeOption[]).map((theme) => {
              const isActive = selectedTheme === theme;
              return (
                <div key={theme} className="flex flex-col gap-2 cursor-pointer" onClick={() => setSelectedTheme(theme)}>
                  <div 
                    className={`
                      relative h-24 rounded-lg border-2 transition-all overflow-hidden
                      ${isActive ? 'border-purple-500 bg-purple-50/10' : 'border-gray-200 hover:border-gray-300'}
                    `}
                  >
                    {/* Mini UI Preview */}
                    <div className="p-2 w-full h-full">
                      {renderThemePreview(theme)}
                    </div>

                    {/* Checkmark for active state */}
                    {isActive && (
                      <div className="absolute bottom-2 right-2 bg-purple-500 rounded-full p-0.5 text-white shadow-sm">
                        <Check size={12} strokeWidth={3} />
                      </div>
                    )}
                  </div>
                  <span 
                    className={`text-xs text-center capitalize ${isActive ? 'text-purple-500 font-medium' : 'text-gray-500'}`}
                  >
                    {theme}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 4: Accent Color */}
        <section className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-gray-700">Accent color</h2>
            <p className="text-xs text-gray-400 mt-0.5">Pick your platform's main color</p>
          </div>
          <div className="flex gap-2">
            {COLORS.map((color) => {
              const isSelected = selectedColor === color.id;
              return (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color.id)}
                  className={`
                    w-6 h-6 rounded-full transition-all
                    ${isSelected ? `ring-2 ring-offset-2 ${color.twRing}` : 'hover:scale-110'}
                  `}
                  style={{ backgroundColor: color.hex }}
                  aria-label={`Select ${color.id} color`}
                />
              );
            })}
          </div>
        </section>

        {/* Section 5: Toggle Options */}
        <section className="space-y-5">
          {/* Row 1: Reduce Motion */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-gray-500">
                <Sun size={20} />
              </div>
              <span className="text-sm font-medium text-gray-700">Reduce motion</span>
            </div>
            <button 
              onClick={() => handleToggle('reduceMotion')}
              className={`
                relative w-11 h-6 rounded-full transition-colors duration-200 ease-in-out focus:outline-none
                ${toggles.reduceMotion ? 'bg-purple-500' : 'bg-gray-300'}
              `}
            >
              <span 
                className={`
                  absolute top-1 left-1 bg-white w-4 h-4 rounded-full shadow-sm transition-transform duration-200 ease-in-out
                  ${toggles.reduceMotion ? 'translate-x-5' : 'translate-x-0'}
                `} 
              />
            </button>
          </div>

          {/* Row 2: Auto Play */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-gray-500">
                <Play size={20} />
              </div>
              <span className="text-sm font-medium text-gray-700">Auto play</span>
            </div>
            <button 
              onClick={() => handleToggle('autoPlay')}
              className={`
                relative w-11 h-6 rounded-full transition-colors duration-200 ease-in-out focus:outline-none
                ${toggles.autoPlay ? 'bg-purple-500' : 'bg-gray-300'}
              `}
            >
              <span 
                className={`
                  absolute top-1 left-1 bg-white w-4 h-4 rounded-full shadow-sm transition-transform duration-200 ease-in-out
                  ${toggles.autoPlay ? 'translate-x-5' : 'translate-x-0'}
                `} 
              />
            </button>
          </div>

          {/* Row 3: High Quality Photo */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-gray-500">
                <ImageIcon size={20} />
              </div>
              <span className="text-sm font-medium text-gray-700">High quality photo</span>
            </div>
            <button 
              onClick={() => handleToggle('highQuality')}
              className={`
                relative w-11 h-6 rounded-full transition-colors duration-200 ease-in-out focus:outline-none
                ${toggles.highQuality ? 'bg-purple-500' : 'bg-gray-300'}
              `}
            >
              <span 
                className={`
                  absolute top-1 left-1 bg-white w-4 h-4 rounded-full shadow-sm transition-transform duration-200 ease-in-out
                  ${toggles.highQuality ? 'translate-x-5' : 'translate-x-0'}
                `} 
              />
            </button>
          </div>
        </section>

        {/* Section 6: Action Buttons */}
        <footer className="flex items-center justify-between pt-4 border-t border-gray-100">
          <button 
            onClick={handleReset}
            className="text-sm text-gray-400 hover:text-gray-600 transition-colors flex items-center gap-1"
          >
            Reset to default
          </button>
          
          <div className="flex gap-3">
            <button className="border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button className="bg-purple-600 text-white rounded-lg px-4 py-2 text-sm hover:bg-purple-700 shadow-sm transition-colors">
              Save Preferences
            </button>
          </div>
        </footer>

      </div>
    </div>
  );
}
