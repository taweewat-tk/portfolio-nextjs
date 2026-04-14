'use client';

import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { AppThemeProvider } from '@/theme';
import { ThemeModeProvider } from '@/theme/context/ThemeModeContext';
import { ThemeWrapper } from './ThemeWrapper';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <ThemeModeProvider>
        <ThemeWrapper>{children}</ThemeWrapper>
      </ThemeModeProvider>
    </AppRouterCacheProvider>
  );
}
