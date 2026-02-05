import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ThemeColors {
  background: string;
  card: string;
  cardBorder: string;
  text: string;
  textSecondary: string;
  primary: string;
  surface: string;
  deep: string;
  wild: string;
  accent: string;
  buttonBg: string;
  buttonText: string;
  icon: string;
  overlay: string;
}

interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
  colors: ThemeColors;
}

const lightColors: ThemeColors = {
  background: '#F8F9FA',
  card: '#FFFFFF',
  cardBorder: '#E9ECEF',
  text: '#212529',
  textSecondary: '#6C757D',
  primary: '#5E60CE',
  surface: '#4ECDC4',
  deep: '#9B59B6',
  wild: '#E74C3C',
  accent: '#FF6B6B',
  buttonBg: '#5E60CE',
  buttonText: '#FFFFFF',
  icon: '#495057',
  overlay: 'rgba(0, 0, 0, 0.5)',
};

const darkColors: ThemeColors = {
  background: '#121212',
  card: '#1E1E1E',
  cardBorder: '#2D2D2D',
  text: '#F8F9FA',
  textSecondary: '#ADB5BD',
  primary: '#7B7FDE',
  surface: '#5ED9D0',
  deep: '#B77DD8',
  wild: '#FF6B6B',
  accent: '#FF8787',
  buttonBg: '#7B7FDE',
  buttonText: '#FFFFFF',
  icon: '#E9ECEF',
  overlay: 'rgba(0, 0, 0, 0.7)',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemColorScheme === 'dark');

  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      const saved = await AsyncStorage.getItem('theme_preference');
      if (saved !== null) {
        setIsDark(saved === 'dark');
      }
    } catch (error) {
      console.log('Error loading theme preference:', error);
    }
  };

  const toggleTheme = async () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    try {
      await AsyncStorage.setItem('theme_preference', newTheme ? 'dark' : 'light');
    } catch (error) {
      console.log('Error saving theme preference:', error);
    }
  };

  const colors = isDark ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
