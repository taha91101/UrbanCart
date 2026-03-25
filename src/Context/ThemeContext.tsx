import React, { createContext, useContext, useState, useMemo } from 'react';
import { Appearance } from 'react-native';
import { themes, ThemeType } from '../theme/theme';

type ThemeContextType = {
  theme: ThemeType;
  mode: 'light' | 'dark';
  toggleTheme: () => void;
  setTheme: (mode: 'light' | 'dark') => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  // 🌗 Default to system theme
  const systemTheme = Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';

  const [mode, setMode] = useState<'light' | 'dark'>(systemTheme);

  const toggleTheme = () => {
    setMode(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const setTheme = (selectedMode: 'light' | 'dark') => {
    setMode(selectedMode);
  };

  const value = useMemo(
    () => ({
      theme: themes[mode],
      mode,
      toggleTheme,
      setTheme,
    }),
    [mode]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
