'use client';

import { Chatbot } from '@/components/chatbot';
import { ThemeProvider } from '@/context/theme-context';
import { ToastProvider } from '@/context/toast-context';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ToastProvider>
        {children}
        <Chatbot />
      </ToastProvider>
    </ThemeProvider>
  );
}
