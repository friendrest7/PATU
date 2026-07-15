'use client';

import { MoonStar, SunMedium } from 'lucide-react';
import { useTheme } from '@/context/theme-context';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/70 px-4 py-2 text-sm font-medium shadow-sm backdrop-blur dark:bg-slate-900/70"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
      <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
    </button>
  );
}
