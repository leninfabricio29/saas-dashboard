export type ThemeType = 'light' | 'dark' | 'forest' | 'sunset' | 'berry' | 'ocean';

export interface Theme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    textTitle: string;
    border: string;
    hover: string;
    active: string;
    success: string;
    warning: string;
    error: string;
    cardBg: string;
    cardHover: string;
  };
}

export const themes: Record<ThemeType, Theme> = {
  light: {
    name: 'Light',
    colors: {
      primary: '#3b82f6',
      secondary: '#8b5cf6',
      background: '#ffffff',
      surface: '#f8fafc',
      text: '#1e293b',
      textSecondary: '#64748b',
      textTitle: '#0f172a',
      border: '#e2e8f0',
      hover: '#f1f5f9',
      active: '#dbeafe',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      cardBg: '#ffffff',
      cardHover: '#f0f4f8',
    },
  },
  dark: {
    name: 'Dark',
    colors: {
      primary: '#60a5fa',
      secondary: '#a78bfa',
      background: '#0f172a',
      surface: '#1e293b',
      text: '#f1f5f9',
      textSecondary: '#cbd5e1',
      textTitle: '#ffffff',
      border: '#334155',
      hover: '#334155',
      active: '#475569',
      success: '#34d399',
      warning: '#fbbf24',
      error: '#f87171',
      cardBg: '#1e293b',
      cardHover: '#334155',
    },
  },
  forest: {
    name: 'Forest',
    colors: {
      primary: '#059669',
      secondary: '#0891b2',
      background: '#f0fdf4',
      surface: '#dcfce7',
      text: '#166534',
      textSecondary: '#4b7c59',
      textTitle: '#15803d',
      border: '#bbf7d0',
      hover: '#d1fae5',
      active: '#a7f3d0',
      success: '#10b981',
      warning: '#d97706',
      error: '#dc2626',
      cardBg: '#f0fdf4',
      cardHover: '#dcfce7',
    },
  },
  sunset: {
    name: 'Sunset',
    colors: {
      primary: '#ea580c',
      secondary: '#dc2626',
      background: '#fffbeb',
      surface: '#fef3c7',
      text: '#92400e',
      textSecondary: '#b45309',
      textTitle: '#7c2d12',
      border: '#fed7aa',
      hover: '#fce7d3',
      active: '#faae71',
      success: '#f97316',
      warning: '#eab308',
      error: '#b91c1c',
      cardBg: '#fffbeb',
      cardHover: '#fef3c7',
    },
  },
  berry: {
    name: 'Berry',
    colors: {
      primary: '#ec4899',
      secondary: '#a855f7',
      background: '#fdf2f8',
      surface: '#fce7f3',
      text: '#831843',
      textSecondary: '#be185d',
      textTitle: '#500724',
      border: '#fbcfe8',
      hover: '#f8bbd0',
      active: '#f472b6',
      success: '#8b5cf6',
      warning: '#f59e0b',
      error: '#dc2626',
      cardBg: '#fdf2f8',
      cardHover: '#fce7f3',
    },
  },
  ocean: {
    name: 'Ocean',
    colors: {
      primary: '#0369a1',
      secondary: '#0891b2',
      background: '#f0f9ff',
      surface: '#cffafe',
      text: '#0c4a6e',
      textSecondary: '#164e63',
      textTitle: '#082f49',
      border: '#a5f3fc',
      hover: '#7dd3fc',
      active: '#06b6d4',
      success: '#0891b2',
      warning: '#ea580c',
      error: '#dc2626',
      cardBg: '#f0f9ff',
      cardHover: '#e0f2fe',
    },
  },
};

export const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  const colors = theme.colors;

  Object.entries(colors).forEach(([key, value]) => {
    root.style.setProperty(`--color-${key}`, value);
  });
};
