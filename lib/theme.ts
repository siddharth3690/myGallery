import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';

export const THEME = {
  light: {
    background: 'hsl(0 0% 100%)', // Pure White
    foreground: 'hsl(0 0% 5%)', // Deep Jet Black
    card: 'hsl(0 0% 100%)',
    cardForeground: 'hsl(0 0% 5%)',
    popover: 'hsl(0 0% 100%)',
    popoverForeground: 'hsl(0 0% 5%)',
    primary: 'hsl(205 100% 45%)', // Classic Blackberry Blue (Darker for contrast)
    primaryForeground: 'hsl(0 0% 100%)',
    secondary: 'hsl(0 0% 94%)', // Silver/Metallic Grey
    secondaryForeground: 'hsl(0 0% 10%)',
    muted: 'hsl(0 0% 94%)',
    mutedForeground: 'hsl(0 0% 40%)',
    accent: 'hsl(0 0% 94%)',
    accentForeground: 'hsl(205 100% 40%)',
    destructive: 'hsl(0 84.2% 60.2%)', // Notification Red
    border: 'hsl(0 0% 85%)',
    input: 'hsl(0 0% 85%)',
    ring: 'hsl(205 100% 45%)', // Focus ring matches Primary
    radius: '0.5rem', // Slightly squarer for that "hardware" feel
    chart1: 'hsl(205 100% 45%)', // BB Blue
    chart2: 'hsl(150 100% 35%)', // LED Green
    chart3: 'hsl(0 84% 60%)',    // LED Red
    chart4: 'hsl(45 90% 55%)',   // Amber
    chart5: 'hsl(0 0% 40%)',     // Grey
  },
  dark: {
    background: 'hsl(0 0% 4%)', // Very deep Carbon Black (almost OLED)
    foreground: 'hsl(0 0% 98%)', // Crisp White
    card: 'hsl(0 0% 8%)', // Dark Charcoal
    cardForeground: 'hsl(0 0% 98%)',
    popover: 'hsl(0 0% 8%)',
    popoverForeground: 'hsl(0 0% 98%)',
    primary: 'hsl(205 100% 50%)', // Electric Blackberry Blue
    primaryForeground: 'hsl(0 0% 100%)',
    secondary: 'hsl(0 0% 15%)', // Gunmetal
    secondaryForeground: 'hsl(0 0% 98%)',
    muted: 'hsl(0 0% 15%)',
    mutedForeground: 'hsl(0 0% 65%)',
    accent: 'hsl(0 0% 15%)',
    accentForeground: 'hsl(205 100% 50%)',
    destructive: 'hsl(0 62.8% 30.6%)',
    border: 'hsl(0 0% 20%)', // Subtle grey borders
    input: 'hsl(0 0% 20%)',
    ring: 'hsl(205 100% 50%)',
    radius: '0.5rem',
    chart1: 'hsl(205 100% 50%)',
    chart2: 'hsl(150 80% 45%)',
    chart3: 'hsl(0 80% 55%)',
    chart4: 'hsl(45 90% 55%)',
    chart5: 'hsl(0 0% 60%)',
  },
};

export const NAV_THEME: Record<'light' | 'dark', Theme> = {
  light: {
    ...DefaultTheme,
    colors: {
      background: THEME.light.background,
      border: THEME.light.border,
      card: THEME.light.card,
      notification: THEME.light.destructive,
      primary: THEME.light.primary,
      text: THEME.light.foreground,
    },
  },
  dark: {
    ...DarkTheme,
    colors: {
      background: THEME.dark.background,
      border: THEME.dark.border,
      card: THEME.dark.card,
      notification: THEME.dark.destructive,
      primary: THEME.dark.primary,
      text: THEME.dark.foreground,
    },
  },
};