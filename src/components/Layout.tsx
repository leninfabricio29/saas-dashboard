import React, { type ReactNode } from 'react';
import { useTheme } from '../providers/ThemeProvider.tsx';
import { Header } from './Header.tsx';
import { Sidebar } from './Sidebar.tsx';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { currentTheme } = useTheme();

  return (
    <div 
      className="flex flex-col min-h-screen transition-colors"
      style={{ backgroundColor: currentTheme.colors.background }}
    >
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main 
          className="flex-1 ml-64 p-6 transition-colors"
          style={{ backgroundColor: currentTheme.colors.background }}
        >
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
