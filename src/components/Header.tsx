import React, { useState } from 'react';
import { useTheme } from '../providers/ThemeProvider.tsx';
import type { ThemeType } from '../core/utils/themes';

const AVAILABLE_THEMES: { value: ThemeType; label: string; emoji: string }[] = [
  { value: 'light', label: 'Light', emoji: '☀️' },
  { value: 'dark', label: 'Dark', emoji: '🌙' },
  { value: 'forest', label: 'Forest', emoji: '🌲' },
  { value: 'sunset', label: 'Sunset', emoji: '🌅' },
  { value: 'berry', label: 'Berry', emoji: '🍓' },
  { value: 'ocean', label: 'Ocean', emoji: '🌊' },
];

export const Header: React.FC = () => {
  const { themeType, setTheme, currentTheme } = useTheme();
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  return (
    <header 
      className="shadow-md sticky top-0 z-40 transition-colors"
      style={{ backgroundColor: currentTheme.colors.surface, borderBottom: `1px solid ${currentTheme.colors.border}` }}
    >
      <div className="h-16 px-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div 
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold"
            style={{ backgroundColor: currentTheme.colors.primary }}
          >
            P
          </div>
          <h1 
            className="text-xl font-bold transition-colors"
            style={{ color: currentTheme.colors.textTitle }}
          >
            POS System
          </h1>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            className="p-2 rounded-lg transition-colors relative"
            style={{ 
              color: currentTheme.colors.text,
              backgroundColor: currentTheme.colors.hover
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = currentTheme.colors.active}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = currentTheme.colors.hover}
          >
            🔔
          </button>

          <div className="relative">
            <button 
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className="p-2 rounded-lg transition-colors flex items-center space-x-2"
              style={{ 
                color: currentTheme.colors.text,
                backgroundColor: currentTheme.colors.hover
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = currentTheme.colors.active}
              onMouseLeave={(e) => {
                if (!showThemeMenu) e.currentTarget.style.backgroundColor = currentTheme.colors.hover;
              }}
              title="Seleccionar tema"
            >
              <span>🎨</span>
            </button>

            {showThemeMenu && (
              <div 
                className="absolute right-0 mt-2 rounded-lg shadow-xl p-2 space-y-1"
                style={{ 
                  backgroundColor: currentTheme.colors.surface,
                  border: `2px solid ${currentTheme.colors.border}`,
                  minWidth: '200px'
                }}
              >
                {AVAILABLE_THEMES.map((theme) => (
                  <button
                    key={theme.value}
                    onClick={() => {
                      setTheme(theme.value);
                      setShowThemeMenu(false);
                    }}
                    className="w-full flex items-center space-x-2 px-3 py-2 rounded transition-colors text-left"
                    style={{
                      backgroundColor: themeType === theme.value ? currentTheme.colors.primary + '30' : 'transparent',
                      color: themeType === theme.value ? currentTheme.colors.primary : currentTheme.colors.text,
                      fontWeight: themeType === theme.value ? '600' : '400'
                    }}
                    onMouseEnter={(e) => {
                      if (themeType !== theme.value) {
                        e.currentTarget.style.backgroundColor = currentTheme.colors.hover;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (themeType !== theme.value) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }
                    }}
                  >
                    <span>{theme.emoji}</span>
                    <span>{theme.label}</span>
                    {themeType === theme.value && <span className="ml-auto">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold transition-colors"
            style={{ background: `linear-gradient(135deg, ${currentTheme.colors.primary}, ${currentTheme.colors.secondary})` }}
          >
            U
          </div>
        </div>
      </div>
    </header>
  );
};
