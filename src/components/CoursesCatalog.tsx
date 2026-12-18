import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Clock, Star, ArrowUpRight, Users } from 'lucide-react';
import { COURSES_DATA } from '../data/courses';
import { TextReveal } from './TextReveal';
import { Tilt3DCard } from './Tilt3DCard';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ['All', 'Design', 'Business', 'Data & AI', 'Media'] as const;

interface CoursesCatalogProps {
  onOpenCoursePage: (courseId: string) => void;
}

export const CoursesCatalog: React.FC<CoursesCatalogProps> = ({ onOpenCoursePage }) => {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered =
    selectedCategory === 'All'
      ? COURSES_DATA
      : COURSES_DATA.filter((c) => c.category === selectedCategory);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cards = gsap.utils.toArray<HTMLElement>('.course-card-anim');
      const images = gsap.utils.toArray<HTMLElement>('.course-clip-reveal');

      if (prefersReduced) {
        gsap.set(cards, { y: 0, opacity: 1 });
        gsap.set(images, { clipPath: 'inset(0% 0% 0% 0%)' });
        return;
      }

      gsap.fromTo(
        cards,
        { y: 65, scale: 0.94, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        images,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          stagger: 0.14,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Scrubbed dual-column depth parallax on desktop
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        cards.forEach((card, idx) => {
          gsap.fromTo(
            card,
            { y: idx % 2 === 0 ? 28 : -28 },
            {
              y: idx % 2 === 0 ? -18 : 18,
              ease: 'none',
              scrollTrigger: {
                trigger: gridRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: gridRef, dependencies: [selectedCategory] }
  );

  return (
    <section id="courses" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2410C] block mb-3">
            Curated Curriculum
          </span>
          <TextReveal
            as="h2"
            className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#18181B] leading-[1.1]"
          >
            Courses crafted for real mastery.
          </TextReveal>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[#143D30] text-white shadow-sm'
                    : 'bg-white text-[#52525B] border border-[#E7E2D8] hover:border-[#143D30]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Course Cards Grid */}
      <div ref={gridRef} className="grid md:grid-cols-2 gap-8">
        {filtered.map((course) => (
          <Tilt3DCard
            key={course.id}
            maxTilt={7}
            className="course-card-anim group bg-white rounded-[1.75rem] border border-[#E7E2D8] overflow-hidden shadow-[0_12px_36px_rgba(24,24,27,0.05)] hover:shadow-[0_32px_70px_rgba(20,61,48,0.16)] hover:border-[#143D30]/40 transition-all duration-500 flex flex-col justify-between"
          >
            <div>
              <div
                onClick={() => onOpenCoursePage(course.id)}
                data-cursor="view"
                className="course-clip-reveal relative h-64 overflow-hidden bg-[#F2EDE4] cursor-pointer"
              >
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/65 via-[#18181B]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-[#18181B] text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5">
                  {course.category}
                </span>
                <span className="absolute top-4 right-4 bg-[#143D30] text-white text-xs font-semibold px-3 py-1.5 rounded-full transition-colors duration-300 group-hover:bg-[#C2410C]">
                  {course.price}
                </span>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-white/95 backdrop-blur-md text-[#18181B] px-4 py-2.5 rounded-xl text-xs font-semibold shadow-lg translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                  <span>Open Course Page &amp; Full Syllabus</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C2410C]" />
                </div>
              </div>

              <div className="p-7 pb-5">
                <div className="flex items-center gap-4 text-xs text-[#52525B] mb-3">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#C2410C]" />
                    {course.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                    {course.rating}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#143D30]" />
                    {course.students} students
                  </span>
                </div>

                <h3
                  onClick={() => onOpenCoursePage(course.id)}
                  className="font-serif text-2xl font-semibold text-[#18181B] mb-2 leading-snug group-hover:text-[#143D30] transition-colors duration-300 cursor-pointer"
                >
                  {course.title}
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  {course.subtitle}
                </p>
              </div>
            </div>

            <div className="px-7 py-5 border-t border-[#F0ECE3] flex items-center justify-between">
              <div className="text-xs text-[#52525B]">
                Instructor:{' '}
                <span className="font-semibold text-[#18181B]">{course.instructor}</span>
              </div>
              <button
                onClick={() => onOpenCoursePage(course.id)}
                className="hover-underline inline-flex items-center gap-1.5 text-sm font-semibold text-[#143D30] hover:text-[#C2410C] transition-colors cursor-pointer group/btn"
              >
                <span>View Course</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </button>
            </div>
          </Tilt3DCard>
        ))}
      </div>
    </section>
  );
};
