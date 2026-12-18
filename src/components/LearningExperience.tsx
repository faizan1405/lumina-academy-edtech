import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { TextReveal } from './TextReveal';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    step: '01',
    title: 'Interactive Live Workshops',
    desc: 'Learn in small, focused cohorts with real-time feedback instead of passive pre-recorded lectures.',
    tag: 'Weekly Live',
  },
  {
    step: '02',
    title: 'Portfolio-Ready Projects',
    desc: 'Every module ends with a tangible project reviewed line-by-line by industry practitioners.',
    tag: 'Hands-On',
  },
  {
    step: '03',
    title: '1-on-1 Mentor Office Hours',
    desc: 'Book dedicated sessions with senior designers, strategists, and engineers whenever you need clarity.',
    tag: 'Personal Guidance',
  },
  {
    step: '04',
    title: 'Lifetime Alumni Network',
    desc: 'Graduate into a global community of 18,400+ creators, founders, and hiring partners.',
    tag: 'Career Growth',
  },
];

export const LearningExperience: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cards = gsap.utils.toArray<HTMLElement>('.pillar-card');
      if (prefersReduced) {
        gsap.set(cards, { y: 0, scale: 1, opacity: 1 });
        return;
      }

      gsap.fromTo(
        cards,
        { y: 70, scale: 0.92, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.9,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 px-6 max-w-6xl mx-auto border-t border-[#E7E2D8]"
    >
      <div className="mb-14 max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2410C] block mb-3">
          The Learning Experience
        </span>
        <TextReveal
          as="h2"
          className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#18181B] leading-[1.1]"
        >
          Built around human mentorship and real outcomes.
        </TextReveal>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.step}
            className="pillar-card group bg-white rounded-3xl p-7 border border-[#E7E2D8] hover:bg-[#143D30] hover:border-[#143D30] hover:-translate-y-2 hover:shadow-[0_24px_55px_rgba(20,61,48,0.22)] transition-all duration-500 flex flex-col justify-between cursor-default"
          >
            <div>
              <div className="flex items-center justify-between mb-7">
                <span className="font-serif text-3xl font-bold text-[#143D30] group-hover:text-[#FDE68A] group-hover:scale-110 origin-left transition-all duration-300">
                  {pillar.step}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FAF8F5] text-[#C2410C] border border-[#E7E2D8] group-hover:bg-white/15 group-hover:text-white group-hover:border-white/20 transition-colors duration-300">
                  {pillar.tag}
                </span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#18181B] group-hover:text-white mb-2.5 transition-colors duration-300">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#52525B] group-hover:text-emerald-100/85 leading-relaxed transition-colors duration-300">
                {pillar.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
