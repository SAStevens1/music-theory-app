import React, { createContext, useContext } from 'react';
import { useColorScheme } from 'react-native';
import { lightColors, darkColors, ThemeColors } from './theme';

export type Scheme = 'light' | 'dark';

interface ThemeContextValue {
  colors: ThemeColors;
  scheme: Scheme;
}

const ThemeContext = createContext<ThemeContextValue>({ colors: lightColors, scheme: 'light' });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const scheme: Scheme = systemScheme === 'dark' ? 'dark' : 'light';
  const colors = scheme === 'dark' ? darkColors : lightColors;
  return <ThemeContext.Provider value={{ colors, scheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
