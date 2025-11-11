import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Theme, ThemeType } from '../types';
import { themes } from '../themes';
import { getItem, setItem, STORAGE_KEYS } from '../utils/storage';

interface ThemeContextValue {
  theme: Theme;
  themeType: ThemeType;
  setTheme: (themeType: ThemeType) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  // Initialize theme from LocalStorage or default to 'normal'
  const [themeType, setThemeType] = useState<ThemeType>(() => {
    const savedTheme = getItem<ThemeType>(STORAGE_KEYS.THEME);
    return savedTheme && (savedTheme === 'digital' || savedTheme === 'normal' || savedTheme === 'halloween')
      ? savedTheme
      : 'normal';
  });

  const [theme, setThemeState] = useState<Theme>(themes[themeType]);

  // Update theme and persist to LocalStorage
  const setTheme = React.useCallback((newThemeType: ThemeType) => {
    setThemeType(newThemeType);
    setThemeState(themes[newThemeType]);
    setItem(STORAGE_KEYS.THEME, newThemeType);
  }, []);

  // Sync theme state when themeType changes
  useEffect(() => {
    setThemeState(themes[themeType]);
  }, [themeType]);

  const value: ThemeContextValue = React.useMemo(() => ({
    theme,
    themeType,
    setTheme
  }), [theme, themeType, setTheme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Custom hook to access theme context
 * @returns ThemeContextValue containing current theme and setTheme function
 * @throws Error if used outside of ThemeProvider
 */
export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
