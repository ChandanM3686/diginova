'use client';
import { useEffect } from 'react';
import { tick } from './Sound';
/* Soft click sound on every link, button and tab across the site. */
export default function ClickSound() {
  useEffect(() => {
    const h = (e) => {
      window.__userTouched = true;
      const el = e.target.closest && e.target.closest('a,button,summary,[role=tab],label,select');
      if (el) tick(el.matches('.btn,button,[role=tab]') ? 'btn' : 'link');
    };
    document.addEventListener('pointerdown', h);
    return () => document.removeEventListener('pointerdown', h);
  }, []);
  return null;
}
