import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, Sparkles } from 'lucide-react';
import { playClickSound } from './audio';
import { APP_URL } from '../../lib/config';

/**
 * Early access, while LOVIZA is not yet open for sign-ups. Every "Get started", "Autopilot" and plan button opens this form instead of the app
 * (EARLY_ACCESS in config.ts). The request is saved in LOVIZA's own database through the app's public endpoint.
 */
export const openEarlyAccess = (source = 'landing') => window.dispatchEvent(new CustomEvent('loviza:early-access', { detail: source }));

export const EarlyAccessModal: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [source, setSource] = useState('landing');
  const [state, setState] = useState<'form' | 'sending' | 'done'>('form');
  const [error, setError] = useState('');

  useEffect(() => {
    const show = (e: Event) => { setSource(String((e as CustomEvent).detail ?? 'landing')); setState('form'); setError(''); setOpen(true); };
    window.addEventListener('loviza:early-access', show);
    // Any link into the app (sign in, plans) opens the form instead while LOVIZA is in early access.
    const intercept = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a') as HTMLAnchorElement | null;
      if (a && a.href.startsWith(APP_URL) && !a.href.startsWith(`${APP_URL}/api`)) { e.preventDefault(); show(new CustomEvent('x', { detail: 'app-link' })); }
    };
    document.addEventListener('click', intercept, true);
    if (new URLSearchParams(window.location.search).has('early-access')) show(new CustomEvent('x', { detail: 'page-link' }));
    return () => { window.removeEventListener('loviza:early-access', show); document.removeEventListener('click', intercept, true); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open]);

  if (!open) return null;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    playClickSound();
    const f = new FormData(e.currentTarget);
    setState('sending'); setError('');
    try {
      const r = await fetch(`${APP_URL}/api/public/early-access`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...Object.fromEntries(f.entries()), source }) });
      const j = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!r.ok || !j.ok) { setError(j.error ?? 'Could not save right now. Please try again.'); setState('form'); return; }
      setState('done');
    } catch {
      setError('Could not reach LOVIZA. Please check your connection and try again.'); setState('form');
    }
  };

  const field = 'w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-primary';
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }} role="dialog" aria-modal="true" aria-labelledby="ea-title">
      <div className="relative w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-3xl shadow-2xl shadow-primary/10 text-zinc-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-900">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span id="ea-title" className="text-sm font-extrabold text-white">Get early access to LOVIZA</span>
          </div>
          <button onClick={() => { playClickSound(); setOpen(false); }} className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer" aria-label="Close"><X className="w-5 h-5" /></button>
        </div>
        {state === 'done' ? (
          <div className="px-6 py-10 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-primary mx-auto" />
            <p className="text-lg font-extrabold text-white">You're on the list</p>
            <p className="text-sm text-zinc-400">We'll email you as soon as your LOVIZA access is ready.</p>
            <button onClick={() => setOpen(false)} className="mt-2 px-4 py-2 text-xs font-black text-black bg-primary rounded-lg cursor-pointer">Close</button>
          </div>
        ) : (
          <form onSubmit={submit} className="px-6 py-5 space-y-3">
            <p className="text-sm text-zinc-400">LOVIZA is opening to businesses in small groups. Leave your details and we'll invite you.</p>
            <input name="name" required minLength={2} maxLength={80} placeholder="Your name *" className={field} autoComplete="name" />
            <input name="email" type="email" required maxLength={160} placeholder="Email *" className={field} autoComplete="email" />
            <input name="phone" type="tel" maxLength={24} placeholder="Phone / WhatsApp" className={field} autoComplete="tel" />
            <input name="business" maxLength={120} placeholder="Business name" className={field} autoComplete="organization" />
            <input name="website" maxLength={200} placeholder="Website or Instagram handle" className={field} />
            {/* Hidden from people; bots fill it in. */}
            <input name="company_url" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            {error ? <p className="text-sm text-red-400" role="alert">{error}</p> : null}
            <button type="submit" disabled={state === 'sending'} className="w-full px-4 py-3 text-sm font-black text-black bg-primary hover:bg-primary-light rounded-xl disabled:opacity-60 cursor-pointer">
              {state === 'sending' ? 'Sending…' : 'Request early access'}
            </button>
            <p className="text-[11px] text-zinc-500 text-center">We only use these details to contact you about LOVIZA. <a href="/privacy-policy.html" className="underline">Privacy</a></p>
          </form>
        )}
      </div>
    </div>
  );
};
