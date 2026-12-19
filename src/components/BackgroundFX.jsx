import { useEffect, useRef } from 'react';

export default function BackgroundFX() {
  const lightRef = useRef(null);
  const depthRef = useRef(null);
  const coreRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.25;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = null;

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const animate = () => {
      // Smooth spring-like interpolation so the cursor light glides effortlessly
      currentX += (targetX - currentX) * 0.085;
      currentY += (targetY - currentY) * 0.085;

      if (lightRef.current) {
        lightRef.current.style.background =
          `radial-gradient(640px circle at ${currentX}px ${currentY}px, rgba(181, 137, 99, 0.16), rgba(60, 77, 87, 0.10) 36%, transparent 72%)`;
      }

      if (coreRef.current) {
        coreRef.current.style.transform =
          `translate3d(${currentX - 110}px, ${currentY - 110}px, 0)`;
      }

      if (depthRef.current) {
        const px = (currentX / window.innerWidth - 0.5) * -22;
        const py = (currentY / window.innerHeight - 0.5) * -18;
        depthRef.current.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Subtle animated architectural grid */}
      <div className="pointer-events-none fixed inset-0 tech-grid z-0" />

      {/* 3D parallax depth ambient glow orbs & subtle frosted planes */}
      <div
        ref={depthRef}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-transform duration-300 ease-out"
      >
        <div
          className="orb-float-a absolute -top-24 left-[8%] w-[440px] h-[440px] rounded-full blur-[110px] opacity-35"
          style={{ background: 'radial-gradient(circle, #B58963 0%, transparent 70%)' }}
        />
        <div
          className="orb-float-b absolute top-[32%] -right-24 w-[520px] h-[520px] rounded-full blur-[125px] opacity-40"
          style={{ background: 'radial-gradient(circle, #3C4D57 0%, #0F2228 55%, transparent 75%)' }}
        />
        <div
          className="orb-float-a absolute bottom-[-140px] left-[28%] w-[460px] h-[460px] rounded-full blur-[120px] opacity-30"
          style={{ background: 'radial-gradient(circle, #0F2228 0%, #3C4D57 45%, transparent 72%)' }}
        />

        {/* Delicate floating glass geometric frames strictly in background for 3D depth */}
        <svg className="orb-float-a absolute top-20 right-[8%] w-56 h-56 opacity-25" viewBox="0 0 200 200" fill="none">
          <polygon points="100,14 176,58 176,142 100,186 24,142 24,58" stroke="#D8C3B4" strokeWidth="0.9" />
          <polygon points="100,46 148,74 148,126 100,154 52,126 52,74" stroke="#B58963" strokeOpacity="0.6" strokeWidth="0.9" />
          <circle cx="100" cy="14" r="2.5" fill="#D8C3B4" />
          <circle cx="176" cy="142" r="2.5" fill="#B58963" />
        </svg>
        <svg className="orb-float-b absolute bottom-24 left-[4%] w-48 h-48 opacity-20" viewBox="0 0 180 180" fill="none">
          <rect x="28" y="28" width="124" height="124" rx="22" stroke="#3C4D57" strokeWidth="1.2" transform="rotate(14 90 90)" />
          <rect x="52" y="52" width="76" height="76" rx="14" stroke="#B58963" strokeOpacity="0.5" strokeWidth="1" transform="rotate(-12 90 90)" />
        </svg>
      </div>

      {/* Smooth cursor-following soft warm ambient spotlight */}
      <div ref={lightRef} className="pointer-events-none fixed inset-0 z-0" />

      {/* Tighter subtle inner glow orb tracking the cursor */}
      <div
        ref={coreRef}
        className="pointer-events-none fixed top-0 left-0 w-[220px] h-[220px] rounded-full blur-[65px] opacity-20 z-0"
        style={{ background: 'radial-gradient(circle, #D8C3B4 0%, #B58963 45%, transparent 72%)' }}
      />
    </>
  );
}
