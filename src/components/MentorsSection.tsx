import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { TextReveal } from './TextReveal';

gsap.registerPlugin(ScrollTrigger);

const MENTORS = [
  {
    name: 'Aarav Mehta',
    role: 'Director of Applied Data & AI',
    prev: '12+ Years • Former Lead Scientist',
    image: '/images/mentor-1.png',
    quote:
      'True learning happens when theory meets a real problem. Every week in our studio, students ship work they are proud to put their name on.',
  },
  {
    name: 'Sora Takahashi',
    role: 'Principal Product Designer',
    prev: '10+ Years • Design Systems Lead',
    image: '/images/mentor-2.png',
    quote:
      'We focus on craft, clarity, and thoughtful critique—helping every learner develop a sharp creative voice.',
  },
];

export const MentorsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cards = gsap.utils.toArray<HTMLElement>('.mentor-reveal-card');
      if (prefersReduced) {
        gsap.set(cards, { x: 0, y: 0, opacity: 1 });
        return;
      }

      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { x: idx % 2 === 0 ? -45 : 45, y: 30, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="mentors"
      ref={sectionRef}
      className="py-24 px-6 max-w-6xl mx-auto border-t border-[#E7E2D8]"
    >
      <div className="mb-14 max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2410C] block mb-3">
          Faculty &amp; Mentors
        </span>
        <TextReveal
          as="h2"
          className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#18181B] leading-[1.1]"
        >
          Learn directly from industry practitioners.
        </TextReveal>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {MENTORS.map((mentor) => (
          <div
            key={mentor.name}
            className="mentor-reveal-card bg-white rounded-[1.75rem] border border-[#E7E2D8] overflow-hidden grid sm:grid-cols-5 shadow-[0_12px_36px_rgba(24,24,27,0.04)] hover:shadow-[0_28px_65px_rgba(20,61,48,0.14)] hover:-translate-y-1.5 hover:border-[#143D30]/35 transition-all duration-500 group"
          >
            <div className="sm:col-span-2 relative min-h-[260px] bg-[#EFECE6] overflow-hidden">
              <img
                src={mentor.image}
                alt={mentor.name}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="sm:col-span-3 p-7 flex flex-col justify-between">
              <div>
                <div className="w-8 h-0.5 bg-[#C2410C] mb-3 group-hover:w-16 transition-all duration-500" />
                <span className="text-xs font-semibold text-[#C2410C] block mb-1.5">
                  {mentor.prev}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#18181B] group-hover:text-[#143D30] mb-1 transition-colors duration-300">
                  {mentor.name}
                </h3>
                <p className="text-xs text-[#52525B] mb-5">{mentor.role}</p>
                <p className="text-sm text-[#3F3F46] leading-relaxed italic">
                  "{mentor.quote}"
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
