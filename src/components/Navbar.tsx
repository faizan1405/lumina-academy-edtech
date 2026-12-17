import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Clock,
} from 'lucide-react';
import { COURSES_DATA } from '../data/courses';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onOpenEnroll: () => void;
  onNavigateHome?: () => void;
  onOpenCoursePage?: (courseId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenEnroll,
  onNavigateHome,
  onOpenCoursePage,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const closeTimeout = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMegaEnter = () => {
    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
    setMegaOpen(true);
    setHoveredNav('courses');
  };

  const handleMegaLeave = () => {
    closeTimeout.current = window.setTimeout(() => {
      setMegaOpen(false);
      setHoveredNav(null);
    }, 180);
  };

  const handleCourseClick = (courseId: string) => {
    setMegaOpen(false);
    setMobileOpen(false);
    if (onOpenCoursePage) {
      onOpenCoursePage(courseId);
    }
  };

  const handleAnchorClick = (hash: string) => {
    setMobileOpen(false);
    setMegaOpen(false);
    if (onNavigateHome && window.location.pathname !== '/') {
      onNavigateHome();
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out ${
        scrolled ? 'top-3 w-[92%] max-w-5xl' : 'top-5 w-[94%] max-w-6xl'
      }`}
    >
      <nav
        className={`editorial-glass rounded-full flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? 'px-4 py-2.5 shadow-[0_16px_45px_rgba(20,61,48,0.12)]'
            : 'px-6 py-3.5 shadow-[0_8px_30px_rgba(24,24,27,0.06)]'
        }`}
      >
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            if (onNavigateHome) {
              e.preventDefault();
              onNavigateHome();
            }
          }}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-9 h-9 rounded-full bg-[#143D30] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#C2410C] transition-all duration-300 shadow-sm">
            <BookOpen className="w-4 h-4 text-[#FAF8F5]" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif font-bold tracking-tight text-lg text-[#18181B]">
              Lumina<span className="text-[#C2410C]">.</span>
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#71717A] hidden sm:block">
              Academy
            </span>
          </div>
        </a>

        {/* Desktop Nav Links with Sliding Pill + Courses Mega Menu */}
        <div className="hidden md:flex items-center gap-1.5 text-sm font-medium text-[#52525B]">
          <div
            className="relative"
            onMouseEnter={handleMegaEnter}
            onMouseLeave={handleMegaLeave}
          >
            <button
              onClick={() => handleAnchorClick('#courses')}
              className={`inline-flex items-center gap-1 px-4 py-2 rounded-full transition-all duration-200 cursor-pointer ${
                hoveredNav === 'courses' || megaOpen
                  ? 'bg-[#143D30]/10 text-[#143D30] font-semibold'
                  : 'hover:text-[#143D30]'
              }`}
            >
              <span>Courses</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  megaOpen ? 'rotate-180 text-[#C2410C]' : ''
                }`}
              />
            </button>

            {/* Mega Menu Dropdown */}
            {megaOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[620px]">
                <div className="bg-white rounded-[1.75rem] border border-[#E7E2D8] p-5 shadow-[0_28px_70px_rgba(20,61,48,0.18)] grid grid-cols-12 gap-4">
                  <div className="col-span-8 space-y-2">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C2410C] px-2 mb-1">
                      Cohort Programs
                    </div>
                    {COURSES_DATA.map((course) => (
                      <button
                        key={course.id}
                        onClick={() => handleCourseClick(course.id)}
                        className="w-full flex items-center gap-3 p-2 rounded-2xl hover:bg-[#FAF8F5] transition-colors text-left group/item cursor-pointer"
                      >
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-12 h-12 rounded-xl object-cover shrink-0 group-hover/item:scale-105 transition-transform"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-[#18181B] group-hover/item:text-[#143D30] truncate">
                            {course.title}
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-[#71717A] mt-0.5">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3 text-[#C2410C]" />
                              {course.duration}
                            </span>
                            <span>•</span>
                            <span className="font-semibold text-[#143D30]">
                              {course.price}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#A1A1AA] group-hover/item:text-[#C2410C] transition-colors shrink-0" />
                      </button>
                    ))}
                  </div>

                  {/* Highlight Card inside Mega Menu */}
                  <div className="col-span-4 bg-[#143D30] text-white rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden">
                    <div className="pointer-events-none absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-[#C2410C]/40 blur-2xl" />
                    <div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#FDE68A] mb-2">
                        <Sparkles className="w-3 h-3" />
                        Spring Cohort
                      </span>
                      <p className="font-serif text-lg font-semibold leading-snug mb-2">
                        Need help choosing a track?
                      </p>
                      <p className="text-[11px] text-emerald-100/80 leading-relaxed">
                        Get a personalized syllabus &amp; advisor match in 60 seconds.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setMegaOpen(false);
                        onOpenEnroll();
                      }}
                      className="mt-4 w-full rounded-full bg-white text-[#143D30] py-2 text-xs font-semibold hover:bg-[#FDE68A] transition-colors cursor-pointer"
                    >
                      Start Inquiry →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            onMouseEnter={() => setHoveredNav('experience')}
            onMouseLeave={() => setHoveredNav(null)}
            onClick={() => handleAnchorClick('#experience')}
            className={`px-4 py-2 rounded-full transition-all duration-200 cursor-pointer ${
              hoveredNav === 'experience'
                ? 'bg-[#143D30]/10 text-[#143D30] font-semibold'
                : 'hover:text-[#143D30]'
            }`}
          >
            Experience
          </button>

          <button
            onMouseEnter={() => setHoveredNav('mentors')}
            onMouseLeave={() => setHoveredNav(null)}
            onClick={() => handleAnchorClick('#mentors')}
            className={`px-4 py-2 rounded-full transition-all duration-200 cursor-pointer ${
              hoveredNav === 'mentors'
                ? 'bg-[#143D30]/10 text-[#143D30] font-semibold'
                : 'hover:text-[#143D30]'
            }`}
          >
            Instructors
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <MagneticButton
            onClick={onOpenEnroll}
            className="group btn-sweep inline-flex items-center gap-1.5 rounded-full bg-[#143D30] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-sm"
          >
            <span>Enroll Now</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="md:hidden w-9 h-9 rounded-full bg-white border border-[#E7E2D8] flex items-center justify-center text-[#18181B] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-2 bg-white rounded-3xl border border-[#E7E2D8] p-5 shadow-[0_24px_60px_rgba(24,24,27,0.14)] space-y-3">
          <div className="text-[10px] font-semibold uppercase tracking-widest text-[#C2410C]">
            Courses
          </div>
          <div className="space-y-1.5">
            {COURSES_DATA.map((c) => (
              <button
                key={c.id}
                onClick={() => handleCourseClick(c.id)}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#FAF8F5] text-sm font-semibold text-[#18181B] flex items-center justify-between cursor-pointer"
              >
                <span>{c.title}</span>
                <ArrowUpRight className="w-4 h-4 text-[#C2410C]" />
              </button>
            ))}
          </div>
          <div className="pt-2 border-t border-[#F0ECE3] flex gap-3">
            <button
              onClick={() => handleAnchorClick('#experience')}
              className="text-xs font-semibold text-[#52525B] py-1 cursor-pointer"
            >
              Experience
            </button>
            <button
              onClick={() => handleAnchorClick('#mentors')}
              className="text-xs font-semibold text-[#52525B] py-1 cursor-pointer"
            >
              Instructors
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
