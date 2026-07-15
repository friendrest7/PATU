'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, CircleAlert, LoaderCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

type ToastType = 'success' | 'error' | 'loading';

type Toast = {
  id: string;
  title: string;
  description?: string;
  type: ToastType;
};

type ToastContextValue = {
  pushToast: (toast: Omit<Toast, 'id'>) => void;
  dismissToast: (id: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const pushToast = (toast: Omit<Toast, 'id'>) => {
    const id = crypto.randomUUID();
    setToasts((current) => [...current, { id, ...toast }]);
    if (toast.type !== 'loading') {
      window.setTimeout(() => {
        setToasts((current) => current.filter((item) => item.id !== id));
      }, 4200);
    }
  };

  const dismissToast = (id: string) => setToasts((current) => current.filter((item) => item.id !== id));

  const value = useMemo(() => ({ pushToast, dismissToast }), []);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-[80] w-full max-w-sm space-y-3 px-2 sm:px-0">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              className={cn(
                'glass-panel flex items-start gap-3 rounded-2xl p-4 text-sm shadow-glass',
                toast.type === 'success' && 'border-emerald-500/30',
                toast.type === 'error' && 'border-rose-500/30',
                toast.type === 'loading' && 'border-sky-500/30'
              )}
            >
              {toast.type === 'success' && <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-500" />}
              {toast.type === 'error' && <CircleAlert className="mt-0.5 h-5 w-5 text-rose-500" />}
              {toast.type === 'loading' && <LoaderCircle className="mt-0.5 h-5 w-5 animate-spin text-sky-500" />}
              <div className="flex-1">
                <p className="font-semibold">{toast.title}</p>
                {toast.description && <p className="mt-1 text-slate-500 dark:text-slate-300">{toast.description}</p>}
              </div>
              <button onClick={() => dismissToast(toast.id)} aria-label="Dismiss toast" className="focus-ring rounded-full p-1">
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProvider');
  return context;
}
