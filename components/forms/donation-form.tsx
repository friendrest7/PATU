'use client';

import { useState } from 'react';
import { submitDonation } from '@/services/api';
import { useToast } from '@/context/toast-context';

const amounts = [5, 10, 20, 50];

export function DonationForm({ t }: { t: (key: string) => string }) {
  const { pushToast } = useToast();
  const [amount, setAmount] = useState<number>(10);
  const [customAmount, setCustomAmount] = useState('');

  const displayAmount = customAmount ? Number(customAmount) : amount;

  const handleDonate = async () => {
    pushToast({ type: 'loading', title: t('processing'), description: t('processingDonation') });
    try {
      await submitDonation({ amount: displayAmount });
      pushToast({ type: 'success', title: t('thankYou'), description: t('receiptReady') });
    } catch {
      pushToast({ type: 'error', title: t('error'), description: t('donationFailed') });
    }
  };

  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {amounts.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              setAmount(value);
              setCustomAmount('');
            }}
            className={`focus-ring rounded-2xl border px-4 py-3 font-semibold ${
              amount === value && !customAmount
                ? 'border-brand-500 bg-brand-500 text-white'
                : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950'
            }`}
          >
            ${value}
          </button>
        ))}
      </div>
      <label className="grid gap-2 text-sm font-medium">
        {t('customAmount')}
        <input
          type="number"
          min="1"
          value={customAmount}
          onChange={(event) => setCustomAmount(event.target.value)}
          className="focus-ring rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950"
        />
      </label>
      <button onClick={handleDonate} className="focus-ring rounded-full bg-brand-500 px-6 py-3 font-semibold text-white">
        {t('donateNow')} ${displayAmount || amount}
      </button>
    </div>
  );
}
