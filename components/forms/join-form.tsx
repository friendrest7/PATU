'use client';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { submitVolunteer } from '@/services/api';
import { useToast } from '@/context/toast-context';

const schema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  country: z.string().min(2),
  profession: z.string().min(2),
  skills: z.string().min(3),
  availability: z.string().min(2),
  motivation: z.string().min(20),
  resume: z.any().optional()
});

type JoinFormValues = z.infer<typeof schema>;

export function JoinForm({ t }: { t: (key: string) => string }) {
  const { pushToast } = useToast();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<JoinFormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: JoinFormValues) => {
    pushToast({ type: 'loading', title: t('sending'), description: t('sendingVolunteer') });
    try {
      const formData = new FormData();
      formData.append('first_name', values.firstName);
      formData.append('last_name', values.lastName);
      formData.append('email', values.email);
      formData.append('phone', values.phone);
      formData.append('country', values.country);
      formData.append('profession', values.profession);
      formData.append('skills', values.skills);
      formData.append('availability', values.availability);
      formData.append('motivation', values.motivation);
      const files = values.resume as FileList | undefined;
      if (files?.[0]) {
        formData.append('resume', files[0]);
      }
      await submitVolunteer(formData);
      pushToast({ type: 'success', title: t('success'), description: t('volunteerSubmitted') });
    } catch {
      pushToast({ type: 'error', title: t('error'), description: t('volunteerFailed') });
    }
  };

  const fields = [
    ['firstName', t('firstName')],
    ['lastName', t('lastName')],
    ['email', t('email')],
    ['phone', t('phone')],
    ['country', t('country')],
    ['profession', t('profession')],
    ['skills', t('skills')],
    ['availability', t('availability')]
  ] as const;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map(([name, label]) => (
          <label key={name} className="grid gap-2 text-sm font-medium">
            {label}
            <input {...register(name)} className="focus-ring rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950" />
            {errors[name as keyof JoinFormValues] && <span className="text-xs text-rose-500">{t('required')}</span>}
          </label>
        ))}
      </div>
      <label className="grid gap-2 text-sm font-medium">
        {t('motivation')}
        <textarea {...register('motivation')} rows={5} className="focus-ring rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950" />
        {errors.motivation && <span className="text-xs text-rose-500">{t('motivationError')}</span>}
      </label>
      <label className="grid gap-2 text-sm font-medium">
        {t('resume')}
        <input type="file" {...register('resume')} className="focus-ring rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950" />
      </label>
      <button disabled={isSubmitting} className="focus-ring rounded-full bg-brand-500 px-6 py-3 font-semibold text-white">
        {isSubmitting ? t('submitting') : t('submitApplication')}
      </button>
    </form>
  );
}
