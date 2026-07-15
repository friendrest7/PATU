'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useToast } from '@/context/toast-context';
import { confirmPasswordReset, login, registerAccount, requestPasswordReset, verifyEmail } from '@/services/api';

type AuthVariant = 'login' | 'register' | 'forgot' | 'reset' | 'verify';

export function AuthForm({
  variant,
  t
}: {
  variant: AuthVariant;
  t: (key: string) => string;
}) {
  const { pushToast } = useToast();
  const [form, setForm] = useState<Record<string, string>>({ email: '', password: '', name: '' });
  const [loading, setLoading] = useState(false);

  const update = (key: string) => (event: ChangeEvent<HTMLInputElement>) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);

    try {
      if (variant === 'login') {
        const data = await login({ email: form.email, password: form.password });
        localStorage.setItem('accessToken', data.access);
        localStorage.setItem('refreshToken', data.refresh);
        pushToast({ type: 'success', title: 'Success', description: 'Logged in successfully.' });
      } else if (variant === 'register') {
        await registerAccount({
          username: form.name || form.email,
          first_name: form.name,
          last_name: '',
          email: form.email,
          password: form.password,
          role: 'visitor'
        });
        pushToast({ type: 'success', title: 'Success', description: 'Account created.' });
      } else if (variant === 'forgot') {
        await requestPasswordReset({ email: form.email });
        pushToast({ type: 'success', title: 'Success', description: 'Reset link sent.' });
      } else if (variant === 'reset') {
        await confirmPasswordReset({ email: form.email, password: form.password });
        pushToast({ type: 'success', title: 'Success', description: 'Password reset.' });
      } else if (variant === 'verify') {
        await verifyEmail({ email: form.email });
        pushToast({ type: 'success', title: 'Success', description: 'Email verified.' });
      }
    } catch {
      pushToast({ type: 'error', title: 'Error', description: 'Request failed.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      {variant === 'register' && (
        <input
          value={form.name}
          onChange={update('name')}
          placeholder={t('name')}
          className="focus-ring rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950"
        />
      )}
      <input
        value={form.email}
        onChange={update('email')}
        type="email"
        placeholder={t('email')}
        className="focus-ring rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950"
      />
      {variant !== 'forgot' && variant !== 'verify' && (
        <input
          value={form.password}
          onChange={update('password')}
          type="password"
          placeholder={t('password')}
          className="focus-ring rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950"
        />
      )}
      <button disabled={loading} className="focus-ring rounded-full bg-brand-500 px-6 py-3 font-semibold text-white">
        {loading ? 'Submitting...' : t('submit')}
      </button>
    </form>
  );
}
