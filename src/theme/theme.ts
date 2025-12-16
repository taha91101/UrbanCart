// theme.ts
export const lightTheme = {
  background: '#ffffff',
  cardBackground:" #ffffff",
  borderColor: '#E5E7EB',
  text: '#000000',
  primary: '#1E90FF',
  secondary: '#FF69B4',
};

export const darkTheme = {
  background: '#0F172B',
  cardBackground:" #1D293D",
  borderColor: '#374151',
  text: '#ffffff',
  primary: '#1E90FF',
  secondary: '#FF69B4',
};

export const themes = {
  light: lightTheme,
  dark: darkTheme,
};

export type ThemeType = typeof lightTheme;
