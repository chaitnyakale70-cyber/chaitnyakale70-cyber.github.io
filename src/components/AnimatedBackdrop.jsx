import React, { useEffect, useRef } from 'react';

export default function AnimatedBackdrop({ theme }) {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const onPointerMove = (e) => {
      if (!glowRef.current) return;
      glowRef.current.style.setProperty('--mx', `${e.clientX}px`);
      glowRef.current.style.setProperty('--my', `${e.clientY}px`);
      glowRef.current.style.opacity = '1';
    };

    const onPointerLeave = () => {
      if (glowRef.current) glowRef.current.style.opacity = '0';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 24 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.2 + Math.random() * 2.4,
      vy: -(0.18 + Math.random() * 0.34),
      vx: (Math.random() - 0.5) * 0.22,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.14 + Math.random() * 0.26,
    }));

    const tick = (t) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const isDark = themeRef.current === 'dark';
      for (const p of particles) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(t * 0.0007 + p.phase) * 0.16;

        if (p.y < -12) {
          p.y = h + 12;
          p.x = Math.random() * w;
        }
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(242, 232, 214, ${p.alpha})`
          : `rgba(88, 76, 62, ${p.alpha * 0.72})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div className="site-backdrop" aria-hidden="true" />
      <div ref={glowRef} className="cursor-ambient-glow" aria-hidden="true" />
      <canvas ref={canvasRef} className="ambient-particles-canvas" aria-hidden="true" />
    </>
  );
}
