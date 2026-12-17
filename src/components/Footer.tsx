import React, { useState } from 'react';
import { BookOpen, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { COURSES_DATA } from '../data/courses';
import { MagneticButton } from './MagneticButton';

interface FooterProps {
  onNavigateHome: () => void;
  onOpenCoursePage: (courseId: string) => void;
  onOpenEnroll: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onOpenCoursePage,
  onOpenEnroll,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative bg-[#143D30] text-white pt-20 pb-10 px-6 overflow-hidden mt-12">
      {/* Ambient Glass Glows */}
      <div className="pointer-events-none absolute -top-28 left-1/4 w-96 h-96 rounded-full bg-[#C2410C]/25 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-emerald-400/15 blur-[140px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Top Glassmorphic Newsletter & Brand Row */}
        <div className="rounded-[2rem] bg-white/[0.08] backdrop-blur-xl border border-white/15 p-8 sm:p-10 mb-14 grid lg:grid-cols-12 gap-8 items-center shadow-[0_24px_60px_rgba(0,0,0,0.18)]">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-wider text-[#FDE68A] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Weekly Editorial Dispatch</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-2">
              Stay ahead with cohort releases &amp; design essays.
            </h3>
            <p className="text-sm text-emerald-100/75 max-w-md">
              Join 18,400+ builders receiving syllabus previews, live workshop invites, and scholarship alerts.
            </p>
          </div>

          <div className="lg:col-span-6">
            {!subscribed ? (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3 bg-white/10 backdrop-blur-md p-2 rounded-2xl sm:rounded-full border border-white/20"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="flex-1 bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-emerald-100/60 focus:outline-none"
                />
                <MagneticButton
                  type="submit"
                  className="rounded-full bg-white text-[#143D30] px-6 py-3 text-xs sm:text-sm font-semibold hover:bg-[#FDE68A] transition-colors shrink-0"
                >
                  Subscribe
                </MagneticButton>
              </form>
            ) : (
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-4 rounded-2xl border border-white/20 text-sm text-[#FDE68A]">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>You are subscribed! Watch your inbox for our next dispatch.</span>
              </div>
            )}
          </div>
        </div>

        {/* Middle Navigation Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/15">
          <div className="lg:col-span-4">
            <button
              onClick={onNavigateHome}
              className="flex items-center gap-2.5 mb-4 cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-full bg-white text-[#143D30] flex items-center justify-center group-hover:bg-[#FDE68A] transition-colors">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="font-serif font-bold text-xl text-white">
                Lumina<span className="text-[#FDE68A]">.</span>
              </span>
            </button>
            <p className="text-sm text-emerald-100/75 leading-relaxed max-w-xs">
              An interactive cohort-based academy built for designers, strategists, data practitioners, and visual storytellers.
            </p>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FDE68A] mb-4">
              Programs
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/80">
              {COURSES_DATA.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => onOpenCoursePage(c.id)}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer group"
                  >
                    <span>{c.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#FDE68A]" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FDE68A] mb-4">
              Academy
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/80">
              <li>
                <button
                  onClick={onNavigateHome}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigateHome();
                    setTimeout(
                      () =>
                        document
                          .querySelector('#experience')
                          ?.scrollIntoView({ behavior: 'smooth' }),
                      100
                    );
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Learning Experience
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigateHome();
                    setTimeout(
                      () =>
                        document
                          .querySelector('#mentors')
                          ?.scrollIntoView({ behavior: 'smooth' }),
                      100
                    );
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Instructors
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FDE68A] mb-4">
              Admissions
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/80">
              <li>
                <button
                  onClick={onOpenEnroll}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Start Inquiry
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenEnroll}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Scholarships
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenEnroll}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Team Training
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized Editorial Wordmark */}
        <div className="py-10 text-center select-none overflow-hidden">
          <div className="font-serif font-bold text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white/10 leading-none">
            LUMINA ACADEMY
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-100/60">
          <span>© 2026 Lumina Academy. All rights reserved.</span>
          <span>Designed with editorial craft &amp; motion</span>
        </div>
      </div>
    </footer>
  );
};
