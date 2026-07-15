'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, MessageCircle, Send, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { askAssistant } from '@/services/api';
import { useToast } from '@/context/toast-context';

type Message = {
  role: 'assistant' | 'user';
  content: string;
};

export function Chatbot() {
  const t = useTranslations('chatbot');
  const locale = useLocale();
  const { pushToast } = useToast();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: t('welcome') }
  ]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text) return;
    setMessages((current) => [...current, { role: 'user', content: text }]);
    setInput('');
    setLoading(true);
    try {
      const response = await askAssistant({ message: text, locale });
      setMessages((current) => [...current, { role: 'assistant', content: response.reply }]);
    } catch {
      pushToast({ type: 'error', title: t('error'), description: t('fallback') });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[70]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            className="mb-4 w-[min(92vw,24rem)] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 text-white shadow-glass"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div>
                <p className="text-sm font-semibold">{t('title')}</p>
                <p className="text-xs text-slate-300">{t('subtitle')}</p>
              </div>
              <button onClick={() => setOpen(false)} className="focus-ring rounded-full p-2">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-80 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                    message.role === 'assistant'
                      ? 'bg-white/10 text-white'
                      : 'ml-auto bg-brand-500 text-white'
                  }`}
                >
                  {message.content}
                </div>
              ))}
              {loading && <div className="max-w-[85%] rounded-2xl bg-white/10 px-4 py-3 text-sm text-slate-300">{t('thinking')}</div>}
            </div>
            <div className="flex gap-2 border-t border-white/10 p-4">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && sendMessage()}
                placeholder={t('placeholder')}
                className="focus-ring min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400"
              />
              <button onClick={sendMessage} className="focus-ring inline-flex items-center justify-center rounded-2xl bg-brand-500 px-4 py-3">
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setOpen((current) => !current)}
        className="focus-ring flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-white shadow-glow"
        aria-label="Open chatbot"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </button>
    </div>
  );
}
