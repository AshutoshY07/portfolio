import { useEffect } from 'react';

export default function BackgroundFX() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const handleMove = (e) => {
      document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 tech-grid z-0" />
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(720px circle at var(--cursor-x) var(--cursor-y), rgba(57,139,255,0.12), rgba(72,217,245,0.045) 36%, transparent 72%)',
        }}
      />
    </>
  );
}
