import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ThemeType, Theme } from '../core/utils/themes';
import { themes, applyTheme } from '../core/utils/themes';

interface ThemeContextType {
  currentTheme: Theme;
  themeType: ThemeType;
  setTheme: (theme: ThemeType) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: ThemeType;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultTheme = 'light',
}) => {
  const [themeType, setThemeType] = useState<ThemeType>(defaultTheme);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme') as ThemeType | null;
    if (savedTheme) {
      setThemeType(savedTheme);
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      const theme = themes[themeType];
      applyTheme(theme);
      localStorage.setItem('theme', themeType);
      document.documentElement.classList.toggle('dark', themeType === 'dark');
    }
  }, [themeType, mounted]);

  const value: ThemeContextType = {
    currentTheme: themes[themeType],
    themeType,
    setTheme: setThemeType,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme debe ser usado dentro de ThemeProvider');
  }
  return context;
};
