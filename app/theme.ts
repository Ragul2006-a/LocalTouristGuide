// app/theme.ts
import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#2563EB',     // Blue
    secondary: '#10B981',   // Emerald
    surface: '#FFFFFF',
    background: '#F7F7F7',
    text: '#0F172A',        // Slate-900
    muted: '#64748B',       // Slate-500
    card: '#FFFFFF',
    border: '#E5E7EB',
    warning: '#F59E0B',
  },
  roundness: 12,
};
