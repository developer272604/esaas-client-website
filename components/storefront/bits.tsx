"use client";
import { useState, type FormEvent } from 'react';
import { useUiStore } from '@/store/ui';

/** Footer newsletter signup. Real client sites can later wire `onSubmit` to an actual list. */
export function Newsletter({ id, button, placeholder }: { id: string; button: string; placeholder: string }) {
  const toast = useUiStore((s) => s.showToast);
  const [email, setEmail] = useState('');
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setEmail('');
    toast('Thanks for subscribing!');
  };
  return (
    <form className="nl" onSubmit={onSubmit}>
      <input id={id} type="email" required autoComplete="email" placeholder={placeholder} aria-label="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button className="btn" type="submit">
        {button}
      </button>
    </form>
  );
}

const SOCIALS = [
  { label: 'Instagram', d: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 4.2A4.8 4.8 0 1 0 16.8 12 4.8 4.8 0 0 0 12 7.2zm6.2-.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1z' },
  { label: 'Facebook', d: 'M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z' },
  { label: 'YouTube', d: 'M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 5 12 5 12 5s-6 0-7.7.3a2.7 2.7 0 0 0-1.9 1.9A28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9C6 19 12 19 12 19s6 0 7.7-.3a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8zM10 15.5v-7l6 3.5z' },
];

export function Socials({ extra }: { extra?: { label: string; d: string } }) {
  const items = extra ? [...SOCIALS, extra] : SOCIALS;
  return (
    <div className="soc">
      {items.map((s) => (
        <a key={s.label} href="/" aria-label={s.label}>
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <path fill="currentColor" d={s.d} />
          </svg>
        </a>
      ))}
    </div>
  );
}
