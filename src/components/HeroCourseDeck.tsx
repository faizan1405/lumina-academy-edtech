import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Star, Users, PlayCircle, ArrowUpRight, Sparkles } from 'lucide-react';

interface HeroCourseDeckProps {
  onOpenCoursePage?: (courseId: string) => void;
}

export const HeroCourseDeck: React.FC<HeroCourseDeckProps> = ({ onOpenCoursePage }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('.hero-glass-card');
      gsap.fromTo(
        cards,
        { y: 36, opacity: 0, scale: 0.94 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          stagger: 0.14,
          delay: 0.3,
          ease: 'power3.out',
        }
      );

      // Gentle ambient float on each glass card (different phases)
      cards.forEach((card, i) => {
        gsap.to(card, {
          y: i % 2 === 0 ? -8 : 8,
          duration: 2.8 + i * 0.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 1.1 + i * 0.25,
        });
      });
    },
    { scope: containerRef }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 9, ry: x * 11 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[480px] sm:h-[570px] flex items-center justify-center perspective-1200"
    >
      <div
        className="relative w-full max-w-[490px] h-[420px] sm:h-[470px] preserve-3d transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* Main Editorial Studio Photograph */}
        <div className="w-full h-full rounded-[2.25rem] overflow-hidden shadow-[0_36px_90px_rgba(20,61,48,0.18)] border border-white/80 bg-white relative">
          <img
            src="/images/hero-studio.jpg"
            alt="Students collaborating in Lumina Academy sunlit studio"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/65 via-transparent to-transparent" />

          {/* Frosted Glass Bottom Studio Bar */}
          <div className="absolute bottom-5 left-5 max-w-[265px] rounded-2xl bg-white/15 backdrop-blur-xl border border-white/30 p-3.5 text-white">
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#FDE68A]">
                <PlayCircle className="w-3.5 h-3.5" />
                Live Cohort Studio
              </span>
            </div>
            <p className="font-serif text-base sm:text-lg font-medium leading-snug">
              Interactive workshops &amp; real-world craft
            </p>
          </div>
        </div>

        {/* Floating Glass Card 1: Product Design & UX (Top Left) */}
        <div
          onClick={() => onOpenCoursePage?.('product-design')}
          data-cursor="view"
          className="hero-glass-card hidden sm:flex items-center gap-3.5 absolute -left-10 top-6 bg-white/75 backdrop-blur-2xl rounded-2xl p-3.5 shadow-[0_24px_55px_rgba(20,61,48,0.16)] border border-white/85 w-68 hover:scale-105 hover:bg-white/90 hover:border-[#C2410C]/45 transition-all duration-300 cursor-pointer group"
          style={{ transform: 'translateZ(52px)' }}
        >
          <img
            src="/images/course-design.jpg"
            alt="Product Design Course"
            className="w-14 h-14 rounded-xl object-cover shrink-0 shadow-xs"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C2410C]">
                Design Track
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#52525B] group-hover:text-[#C2410C] transition-colors" />
            </div>
            <div className="text-sm font-bold text-[#18181B] leading-tight truncate">
              Product Design &amp; UX
            </div>
            <div className="flex items-center gap-1 text-xs text-[#52525B] mt-0.5">
              <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
              <span>4.9 • 10 Weeks</span>
            </div>
          </div>
        </div>

        {/* Floating Glass Card 2: Applied Data Science & AI (Middle Right) */}
        <div
          onClick={() => onOpenCoursePage?.('applied-data')}
          data-cursor="view"
          className="hero-glass-card hidden sm:flex items-center gap-3.5 absolute -right-10 top-32 bg-white/75 backdrop-blur-2xl rounded-2xl p-3.5 shadow-[0_24px_55px_rgba(20,61,48,0.16)] border border-white/85 w-68 hover:scale-105 hover:bg-white/90 hover:border-[#143D30]/45 transition-all duration-300 cursor-pointer group"
          style={{ transform: 'translateZ(72px)' }}
        >
          <img
            src="/images/course-data.jpg"
            alt="Applied Data Science & AI"
            className="w-14 h-14 rounded-xl object-cover shrink-0 shadow-xs"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#143D30]">
                Data &amp; AI
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#52525B] group-hover:text-[#143D30] transition-colors" />
            </div>
            <div className="text-sm font-bold text-[#18181B] leading-tight truncate">
              Applied Data &amp; AI
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#52525B] mt-0.5">
              <Sparkles className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>12 Weeks • Live Labs</span>
            </div>
          </div>
        </div>

        {/* Floating Glass Card 3: Active Learners & Cohort (Bottom Right) */}
        <div
          className="hero-glass-card hidden sm:flex items-center gap-3.5 absolute -right-6 -bottom-7 bg-[#143D30]/85 backdrop-blur-2xl text-white rounded-2xl px-4 py-3.5 shadow-[0_24px_55px_rgba(20,61,48,0.32)] border border-white/25 hover:scale-105 hover:bg-[#143D30] transition-all duration-300 cursor-default"
          style={{ transform: 'translateZ(60px)' }}
        >
          <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
            <Users className="w-4 h-4 text-[#FDE68A]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold leading-none">18,400+ Alumni</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="text-[11px] text-emerald-100/85 mt-1">
              94% Cohort Completion Rate
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
