import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { themes, type ThemeKey, type Theme } from './theme';

interface ThemeContextType {
  themeKey: ThemeKey;
  theme: Theme;
  setThemeKey: (key: ThemeKey) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  themeKey: 'black',
  theme: themes.black,
  setThemeKey: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeKey, setThemeKeyState] = useState<ThemeKey>('black');

  useEffect(() => {
    AsyncStorage.getItem('theme').then((v) => {
      if (v && (v === 'black' || v === 'white' || v === 'red')) {
        setThemeKeyState(v);
      }
    });
  }, []);

  const setThemeKey = (key: ThemeKey) => {
    setThemeKeyState(key);
    AsyncStorage.setItem('theme', key);
  };

  return (
    <ThemeContext.Provider value={{ themeKey, theme: themes[themeKey], setThemeKey }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
