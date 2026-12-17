import React, { useRef, useState } from 'react';
import { Star, Users, PlayCircle } from 'lucide-react';

interface HeroCourseDeckProps {
  onOpenFeaturedCourse?: () => void;
}

export const HeroCourseDeck: React.FC<HeroCourseDeckProps> = ({ onOpenFeaturedCourse }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 12 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[460px] sm:h-[540px] flex items-center justify-center perspective-1200"
    >
      <div
        className="relative w-full max-w-[490px] h-[400px] sm:h-[460px] preserve-3d transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* Main Editorial Studio Photograph */}
        <div className="w-full h-full rounded-[2rem] overflow-hidden shadow-[0_32px_80px_rgba(20,61,48,0.16)] border border-[#E7E2D8] bg-white">
          <img
            src="/images/hero-studio.jpg"
            alt="Students collaborating in Lumina Academy sunlit studio"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/65 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider bg-white/20 backdrop-blur-md px-3 py-1 rounded-full mb-2">
              <PlayCircle className="w-3.5 h-3.5" />
              Live Cohort Studio
            </span>
            <p className="font-serif text-xl sm:text-2xl font-medium leading-snug">
              Interactive workshops &amp; real-world mentorship
            </p>
          </div>
        </div>

        {/* Floating 3D Layer 1: Course Preview Card */}
        <div
          onClick={onOpenFeaturedCourse}
          className="hidden sm:flex items-center gap-3.5 absolute -left-8 top-10 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-[0_20px_45px_rgba(24,24,27,0.12)] border border-[#E7E2D8] w-64 hover:scale-105 hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(194,65,12,0.18)] hover:border-[#C2410C]/40 transition-all duration-300 cursor-pointer"
          style={{ transform: 'translateZ(48px)' }}
        >
          <img
            src="/images/course-design.jpg"
            alt="Product Design Course"
            className="w-14 h-14 rounded-xl object-cover shrink-0"
          />
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C2410C]">
              Featured Course
            </div>
            <div className="text-sm font-bold text-[#18181B] leading-tight">
              Product Design &amp; UX
            </div>
            <div className="flex items-center gap-1 text-xs text-[#52525B] mt-0.5">
              <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
              <span>4.9 (1,420 learners)</span>
            </div>
          </div>
        </div>

        {/* Floating 3D Layer 2: Active Learners Pill */}
        <div
          className="hidden sm:flex items-center gap-3 absolute -right-6 bottom-12 bg-[#143D30] text-white rounded-2xl px-4 py-3 shadow-[0_20px_45px_rgba(20,61,48,0.28)] hover:scale-105 hover:-translate-y-1 hover:bg-[#1E5241] transition-all duration-300 cursor-pointer"
          style={{ transform: 'translateZ(60px)' }}
        >
          <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
            <Users className="w-4 h-4 text-[#FDE68A]" />
          </div>
          <div>
            <div className="text-sm font-bold leading-none">18,400+</div>
            <div className="text-[11px] text-emerald-100/80 mt-1">
              Active Global Learners
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
