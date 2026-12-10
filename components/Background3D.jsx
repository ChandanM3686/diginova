'use client';
import { useEffect, useRef } from 'react';
/* Full-site 3D background: a rotating point-and-line globe plus a drifting particle field,
   projected in perspective on a 2D canvas. No library.
   Perf: starts when the browser is idle, ~24fps, batched drawing, pauses while scrolling,
   when the tab is hidden, and draws one still frame under prefers-reduced-motion. */
export default function Background3D() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d', { alpha: true });
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = innerWidth < 700;
    let W = 0, H = 0, raf = 0, t = 0, mx = 0, my = 0, sy = 0, scrolling = 0, started = false, dk = false;
    const N = small ? 90 : 180, globe = [], dust = [];
    for (let i = 0; i < N; i++) { // fibonacci sphere
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
      globe.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }
    for (let i = 0; i < 0; i++) dust.push([Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1]);
    const P = globe.map(() => [0, 0, 0]);
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const readTheme = () => { const th = document.documentElement.dataset.theme; dk = th === 'dark' || (!th && mq.matches); };
    const size = () => { const dpr = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); if (reduce || !raf) draw(); };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const base = dk ? '94,234,212' : '15,118,110';
      const R = Math.min(W, H) * (W < 700 ? 0.6 : 0.5), cx = W * (W < 900 ? 0.5 : 0.82) + mx * 20, cy = H * 0.42 - sy * 0.08 + my * 20;
      const ay = t + mx * 0.3, ax = 0.35 + my * 0.2, ca = Math.cos(ay), sa = Math.sin(ay), cb = Math.cos(ax), sb = Math.sin(ax), F = 2.6;
      for (let i = 0; i < N; i++) { const [x, y, z] = globe[i], x1 = x * ca - z * sa, z1 = x * sa + z * ca, y1 = y * cb - z1 * sb, z2 = y * sb + z1 * cb, k = F / (F + z2), p = P[i]; p[0] = cx + x1 * R * k; p[1] = cy + y1 * R * k; p[2] = z2; }
      if (W >= 700) { // links: one batched path per depth half
        const lim = (R * 0.22) ** 2;
        ctx.lineWidth = 0.6;
        for (const front of [false, true]) {
          ctx.beginPath();
          for (let i = 0; i < N; i += 2) { const a = P[i]; if ((a[2] < 0) !== front) continue;
            for (let j = i + 1; j < Math.min(i + 6, N); j++) { const b = P[j], dx = a[0] - b[0], dy = a[1] - b[1]; if (dx * dx + dy * dy < lim) { ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } } }
          ctx.strokeStyle = `rgba(${base},${front ? 0.32 : 0.1})`; ctx.stroke();
        }
      }
      for (const front of [false, true]) { // dots: two batched fills
        ctx.beginPath();
        for (const [x, y, z] of P) { if ((z < 0) !== front) continue; const r = 1.1 + (1 - z) * 0.9; ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.283); }
        ctx.fillStyle = `rgba(${base},${front ? 0.62 : 0.3})`; ctx.fill();
      }
      ctx.beginPath();
      for (const d of dust) { const k = 1.4 / (1.4 + d[2]), x = W / 2 + d[0] * W * 0.6 * k, y = H / 2 + d[1] * H * 0.6 * k - sy * 0.03, r = (1 - d[2]) * 1.4 + 0.2; ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.283); }
      ctx.fillStyle = `rgba(${base},0.22)`; ctx.fill();
    };
    let last = 0;
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (scrolling || now - last < 42) return; last = now;
      t += 0.003; for (const d of dust) { d[2] -= 0.0035; if (d[2] < -1) d[2] = 1; }
      draw();
    };
    const play = () => { cancelAnimationFrame(raf); raf = 0; if (!reduce && !document.hidden) raf = requestAnimationFrame(frame); };
    let st = 0;
    const sc = () => { sy = scrollY; scrolling = 1; clearTimeout(st); st = setTimeout(() => { scrolling = 0; }, 150); };
    const mm = (e) => { mx = e.clientX / W - 0.5; my = e.clientY / H - 0.5; };
    const theme = () => { readTheme(); if (!raf) draw(); };
    const mo = new MutationObserver(theme);
    const start = () => {
      if (started) return; started = true;
      readTheme(); size(); draw(); play();
      addEventListener('resize', size, { passive: true }); addEventListener('scroll', sc, { passive: true }); document.addEventListener('visibilitychange', play);
      if (!small) addEventListener('pointermove', mm, { passive: true });
      mq.addEventListener?.('change', theme); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      cv.classList.add('on');
    };
    const idle = window.requestIdleCallback ? requestIdleCallback(start, { timeout: 2500 }) : setTimeout(start, 1200);
    return () => {
      window.cancelIdleCallback ? cancelIdleCallback(idle) : clearTimeout(idle);
      cancelAnimationFrame(raf); clearTimeout(st); mo.disconnect(); mq.removeEventListener?.('change', theme);
      removeEventListener('resize', size); removeEventListener('pointermove', mm); removeEventListener('scroll', sc); document.removeEventListener('visibilitychange', play);
    };
  }, []);
  return <canvas ref={ref} className="bg3d" aria-hidden="true" />;
}
