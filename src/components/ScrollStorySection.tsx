import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { TextReveal } from './TextReveal';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Chapter {
  num: string;
  tag: string;
  title: string;
  body: string;
  image: string;
  metric: string;
}

const CHAPTERS: Chapter[] = [
  {
    num: '01',
    tag: 'Live Studio Immersion',
    title: 'Learn inside small-group studios, not lonely video playlists.',
    body: 'Every week begins with an interactive studio session where instructors break down real architecture, design decisions, and live case studies.',
    image: '/images/hero-studio.jpg',
    metric: '15:1 Max Learner-to-Mentor Ratio',
  },
  {
    num: '02',
    tag: 'Craft & Critique',
    title: 'Weekly line-by-line feedback from industry practitioners.',
    body: 'Submit real work—not multiple-choice quizzes. Receive recorded video critiques, typography audits, and strategic direction from senior leads.',
    image: '/images/course-design.jpg',
    metric: '48h Guaranteed Critique Turnaround',
  },
  {
    num: '03',
    tag: 'Career & Outcomes',
    title: 'Graduate with portfolio-grade work that speaks for itself.',
    body: 'Present your capstone on Demo Day to hiring partners, design directors, and founders across our global 18,400+ alumni network.',
    image: '/images/course-business.jpg',
    metric: '94% Cohort Completion & Placement',
  },
];

interface ScrollStorySectionProps {
  onOpenEnroll: () => void;
}

export const ScrollStorySection: React.FC<ScrollStorySectionProps> = ({
  onOpenEnroll,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        ScrollTrigger.create({
          trigger: pinRef.current,
          start: 'top top+=72',
          end: '+=1600',
          pin: true,
          anticipatePin: 1,
          scrub: 0.6,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const idx = Math.min(
              CHAPTERS.length - 1,
              Math.floor(self.progress * CHAPTERS.length)
            );
            setActiveChapter(idx);
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const current = CHAPTERS[activeChapter];

  return (
    <section
      ref={sectionRef}
      className="bg-[#143D30] text-white relative overflow-x-clip border-y border-white/10"
    >
      <div ref={pinRef} className="max-w-6xl mx-auto px-6 py-20 lg:py-24">
        {/* Scrubbed Progress Bar */}
        <div className="w-full h-[2px] bg-white/15 rounded-full overflow-hidden mb-10">
          <div
            ref={progressRef}
            className="h-full bg-[#FDE68A] origin-left"
            style={{ transform: 'scaleX(0.05)' }}
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#FDE68A] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The Lumina Method</span>
            </span>

            <TextReveal
              as="h2"
              className="font-serif text-3xl sm:text-5xl font-semibold text-white leading-[1.08] mb-8"
            >
              From curiosity to unmistakable mastery.
            </TextReveal>

            {/* Chapter Selector Pills */}
            <div className="flex flex-wrap gap-2 mb-8">
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.num}
                  type="button"
                  onClick={() => setActiveChapter(idx)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    activeChapter === idx
                      ? 'bg-[#FDE68A] text-[#143D30] shadow-sm'
                      : 'bg-white/10 text-emerald-100/80 hover:bg-white/20'
                  }`}
                >
                  {ch.num} · {ch.tag}
                </button>
              ))}
            </div>

            {/* Active Chapter Copy */}
            <div className="min-h-[160px] transition-all duration-300">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white mb-3 leading-snug">
                {current.title}
              </h3>
              <p className="text-emerald-100/80 text-base leading-relaxed mb-6">
                {current.body}
              </p>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#FDE68A]">
                <span>{current.metric}</span>
              </div>
            </div>

            <div className="mt-8">
              <MagneticButton
                onClick={onOpenEnroll}
                className="group inline-flex items-center gap-2.5 rounded-full bg-white text-[#143D30] px-7 py-3.5 text-sm font-semibold hover:bg-[#FDE68A] transition-colors"
              >
                <span>Join Next Cohort</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
            </div>
          </div>

          {/* Right Crossfading Photographic Frame */}
          <div className="lg:col-span-6">
            <div className="relative h-[340px] sm:h-[440px] rounded-[2rem] overflow-hidden border border-white/20 shadow-[0_32px_80px_rgba(0,0,0,0.35)] bg-[#0F2E24]">
              {CHAPTERS.map((ch, idx) => (
                <img
                  key={ch.num}
                  src={ch.image}
                  alt={ch.tag}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                    activeChapter === idx
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105 pointer-events-none'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F18]/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                <span className="font-serif text-lg font-medium">{current.tag}</span>
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">
                  Chapter {current.num} / 03
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
