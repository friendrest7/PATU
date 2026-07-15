'use client';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { submitContact } from '@/services/api';
import { useToast } from '@/context/toast-context';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(3),
  message: z.string().min(10)
});

type ContactFormValues = z.infer<typeof schema>;

export function ContactForm({ t }: { t: (key: string) => string }) {
  const { pushToast } = useToast();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: ContactFormValues) => {
    pushToast({ type: 'loading', title: t('sending'), description: t('sendingMessage') });
    try {
      await submitContact(values);
      pushToast({ type: 'success', title: t('success'), description: t('messageSent') });
    } catch {
      pushToast({ type: 'error', title: t('error'), description: t('messageFailed') });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      {(['name', 'email', 'subject'] as const).map((field) => (
        <label key={field} className="grid gap-2 text-sm font-medium">
          {t(field)}
          <input {...register(field)} className="focus-ring rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950" />
          {errors[field as keyof ContactFormValues] && <span className="text-xs text-rose-500">{t('required')}</span>}
        </label>
      ))}
      <label className="grid gap-2 text-sm font-medium">
        {t('message')}
        <textarea {...register('message')} rows={6} className="focus-ring rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950" />
        {errors.message && <span className="text-xs text-rose-500">{t('messageError')}</span>}
      </label>
      <button disabled={isSubmitting} className="focus-ring rounded-full bg-brand-500 px-6 py-3 font-semibold text-white">
        {isSubmitting ? t('submitting') : t('sendMessage')}
      </button>
    </form>
  );
}
