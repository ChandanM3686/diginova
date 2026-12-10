'use client';
import { useState } from 'react';
export default function CopyButton({ text }) {
  const [label, setLabel] = useState('Copy');
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setLabel('Copied'); } catch (e) { setLabel('Select and copy'); }
    setTimeout(() => setLabel('Copy'), 1800);
  };
  return <button className="copy" type="button" onClick={copy}>{label}</button>;
}
