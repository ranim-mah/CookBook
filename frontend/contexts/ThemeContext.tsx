import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { THEMES, THEME_METADATA } from '@/constants/colors';

type ThemeName = keyof typeof THEME_METADATA;
type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  currentTheme: ThemeName;
  currentMode: ThemeMode;
  colors: any;
  setTheme: (theme: ThemeName) => Promise<void>;
  setMode: (mode: ThemeMode) => Promise<void>;
  toggleMode: () => Promise<void>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = '@cooki_theme';
const MODE_STORAGE_KEY = '@cooki_mode';

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>('ocean');
  const [currentMode, setCurrentMode] = useState<ThemeMode>('light');
  const [colors, setColors] = useState(THEMES.ocean);

  useEffect(() => {
    loadThemePreferences();
  }, []);

  useEffect(() => {
    updateColors();
  }, [currentTheme, currentMode]);

  const loadThemePreferences = async () => {
    try {
      const [savedTheme, savedMode] = await Promise.all([
        AsyncStorage.getItem(THEME_STORAGE_KEY),
        AsyncStorage.getItem(MODE_STORAGE_KEY),
      ]);

      if (savedTheme && savedTheme in THEME_METADATA) {
        setCurrentTheme(savedTheme as ThemeName);
      }

      if (savedMode && (savedMode === 'light' || savedMode === 'dark')) {
        setCurrentMode(savedMode);
      }
    } catch (error) {
      console.error('Error loading theme preferences:', error);
    }
  };

  const updateColors = () => {
    const themeKey = currentMode === 'dark' 
      ? `${currentTheme}Dark` as keyof typeof THEMES
      : currentTheme;
    setColors(THEMES[themeKey] || THEMES[currentTheme]);
  };

  const setTheme = async (theme: ThemeName) => {
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, theme);
      setCurrentTheme(theme);
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  };

  const setMode = async (mode: ThemeMode) => {
    try {
      await AsyncStorage.setItem(MODE_STORAGE_KEY, mode);
      setCurrentMode(mode);
    } catch (error) {
      console.error('Error saving mode:', error);
    }
  };

  const toggleMode = async () => {
    const newMode = currentMode === 'light' ? 'dark' : 'light';
    await setMode(newMode);
  };

  return (
    <ThemeContext.Provider
      value={{
        currentTheme,
        currentMode,
        colors,
        setTheme,
        setMode,
        toggleMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};