import React, { createContext, useContext, useEffect, useState } from 'react';

const THEME_STORAGE_KEY = 'tso-theme-pref';

const ThemeContext = createContext({
  theme: 'dark',
  setThemeMode: () => {},
  toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const setThemeMode = (nextTheme) => {
    const valid = nextTheme === 'light' ? 'light' : 'dark';
    setTheme(valid);
    if (typeof window !== 'undefined') {
      localStorage.setItem(THEME_STORAGE_KEY, valid);
    }
  };

  const toggleTheme = () => {
    setThemeMode(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider value={{ theme, setThemeMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
