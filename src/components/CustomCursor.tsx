import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export const CustomCursor: React.FC = () => {
  const pointerRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const [cursorMode, setCursorMode] = useState<'default' | 'pointer' | 'view'>('default');
  const [isPressed, setIsPressed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const pos = { x: -100, y: -100 };
    const aura = { x: -100, y: -100 };
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) setVisible(true);

      // 1:1 instant sync for the main pointer
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const viewEl = target.closest('[data-cursor="view"]');
      const interactiveEl = target.closest(
        'a, button, input, select, textarea, [role="button"]'
      );

      if (viewEl) {
        setCursorMode('view');
      } else if (interactiveEl) {
        setCursorMode('pointer');
      } else {
        setCursorMode('default');
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      setIsPressed(true);
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 550);
    };

    const onMouseUp = () => setIsPressed(false);
    const onMouseLeave = () => setVisible(false);

    const animateAura = () => {
      // Snappy 0.32 follow for the ambient aura halo (no CSS transition conflict)
      aura.x += (pos.x - aura.x) * 0.32;
      aura.y += (pos.y - aura.y) * 0.32;
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${aura.x}px, ${aura.y}px, 0)`;
      }
      rafId = requestAnimationFrame(animateAura);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animateAura);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      {/* Click Ripple Animations */}
      {ripples.map((r) => (
        <div
          key={r.id}
          style={{ left: r.x, top: r.y }}
          className="fixed -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-2 border-[#C2410C]/70 animate-ping"
        />
      ))}

      {/* Snappy Ambient Glass Aura Halo */}
      <div
        ref={auraRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color,border-color] duration-200 ${
            cursorMode === 'view'
              ? 'w-0 h-0 opacity-0'
              : cursorMode === 'pointer'
                ? 'w-11 h-11 bg-[#C2410C]/12 border border-[#C2410C]/45 backdrop-blur-[2px]'
                : 'w-8 h-8 bg-[#143D30]/[0.06] border border-[#143D30]/25'
          }`}
        />
      </div>

      {/* 1:1 Instant Precision Pointer */}
      <div
        ref={pointerRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      >
        <div
          className={`transition-transform duration-150 ease-out ${
            isPressed ? 'scale-75' : 'scale-100'
          }`}
        >
          {cursorMode === 'default' && (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="-translate-x-[3px] -translate-y-[3px] drop-shadow-[0_4px_10px_rgba(20,61,48,0.28)]"
            >
              <path
                d="M4.5 3.5L19.5 10.8L12.6 13.2L10.2 20.1L4.5 3.5Z"
                fill="#143D30"
                stroke="#FAF8F5"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          )}

          {cursorMode === 'pointer' && (
            <div className="-translate-x-[4px] -translate-y-[4px] flex items-center gap-1 rounded-full bg-[#C2410C] text-white px-2.5 py-1.5 shadow-[0_10px_24px_rgba(194,65,12,0.4)] border border-white/80">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          )}

          {cursorMode === 'view' && (
            <div className="-translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full bg-[#143D30]/90 backdrop-blur-md text-white px-4 py-2 shadow-[0_14px_34px_rgba(20,61,48,0.45)] border border-white/30">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em]">
                Explore
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#FDE68A]" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
