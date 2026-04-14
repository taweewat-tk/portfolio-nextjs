'use client';

import { AppThemeProvider } from '@/theme';
import { useThemeMode } from '@/theme/context/ThemeModeContext';

export function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { mode } = useThemeMode();
  return <AppThemeProvider mode={mode}>{children}</AppThemeProvider>;
}
