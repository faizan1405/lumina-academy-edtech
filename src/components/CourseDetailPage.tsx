import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Layers,
  Star,
  Users,
} from 'lucide-react';
import { type CourseDetail, COURSES_DATA } from '../data/courses';
import { TextReveal } from './TextReveal';
import { Tilt3DCard } from './Tilt3DCard';
import { MagneticButton } from './MagneticButton';

interface CourseDetailPageProps {
  course: CourseDetail;
  onBackHome: () => void;
  onNavigateCourse: (courseId: string) => void;
  onEnroll: (courseTitle: string) => void;
}

export const CourseDetailPage: React.FC<CourseDetailPageProps> = ({
  course,
  onBackHome,
  onNavigateCourse,
  onEnroll,
}) => {
  const [openWeek, setOpenWeek] = useState<number>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setOpenWeek(0);
  }, [course.id]);

  const otherCourses = COURSES_DATA.filter((c) => c.id !== course.id);

  return (
    <main className="pt-28 pb-24 px-6 max-w-6xl mx-auto">
      {/* Back Breadcrumb */}
      <button
        onClick={onBackHome}
        className="group inline-flex items-center gap-2 text-sm font-semibold text-[#52525B] hover:text-[#143D30] transition-colors mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        <span className="hover-underline">Back to All Courses</span>
      </button>

      {/* Course Hero */}
      <div className="grid lg:grid-cols-12 gap-10 items-center mb-16">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E2D8] text-xs font-semibold text-[#C2410C] mb-5">
            <span>{course.category}</span>
            <span className="text-[#D4CFC5]">•</span>
            <span className="text-[#143D30]">Next Cohort: {course.nextCohort}</span>
          </div>

          <TextReveal
            as="h1"
            immediate
            stagger={0.05}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#18181B] leading-[1.08] mb-5"
          >
            {course.title}
          </TextReveal>

          <TextReveal
            as="p"
            immediate
            delay={0.25}
            stagger={0.015}
            className="text-[#52525B] text-base sm:text-lg leading-relaxed mb-8 max-w-2xl"
          >
            {course.description}
          </TextReveal>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#52525B] mb-8">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#C2410C]" />
              <strong className="text-[#18181B]">{course.duration}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-[#D97706] text-[#D97706]" />
              <strong className="text-[#18181B]">{course.rating}</strong> rating
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#143D30]" />
              <strong className="text-[#18181B]">{course.students}</strong> alumni
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => onEnroll(course.title)}
              className="group btn-sweep inline-flex items-center gap-2.5 rounded-full bg-[#143D30] px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-[0_14px_30px_rgba(20,61,48,0.2)]"
            >
              <span>Enroll Now — {course.price}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Tilt3DCard
            maxTilt={7}
            className="rounded-[2rem] overflow-hidden border border-[#E7E2D8] bg-white shadow-[0_28px_70px_rgba(20,61,48,0.14)]"
          >
            <div className="relative h-72 sm:h-88 overflow-hidden">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-white/80">
                    Lead Instructor
                  </div>
                  <div className="font-serif text-lg font-semibold">
                    {course.instructor}
                  </div>
                </div>
                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold">
                  {course.liveHours}
                </span>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </div>

      {/* Main Content + Sticky Sidebar */}
      <div className="grid lg:grid-cols-12 gap-10 items-start mb-24">
        <div className="lg:col-span-8 space-y-14">
          {/* Outcomes */}
          <section className="bg-white rounded-[1.75rem] border border-[#E7E2D8] p-8">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2410C] block mb-2">
              Outcomes
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#18181B] mb-6">
              What you will master
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {course.outcomes.map((outcome, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-[#FAF8F5] border border-[#EFECE6]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#143D30] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#3F3F46] leading-relaxed">
                    {outcome}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Interactive Syllabus Accordion */}
          <section>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2410C] block mb-2">
              Week-by-Week Breakdown
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#18181B] mb-6">
              Course Syllabus
            </h2>

            <div className="space-y-4">
              {course.syllabus.map((item, idx) => {
                const isOpen = openWeek === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? 'bg-white border-[#143D30]/40 shadow-[0_12px_32px_rgba(20,61,48,0.08)]'
                        : 'bg-white/75 border-[#E7E2D8] hover:border-[#143D30]/30'
                    }`}
                  >
                    <button
                      onClick={() => setOpenWeek(isOpen ? -1 : idx)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer"
                    >
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#C2410C] block mb-1">
                          {item.week}
                        </span>
                        <span className="font-serif text-lg sm:text-xl font-semibold text-[#18181B]">
                          {item.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#52525B] transition-transform duration-300 shrink-0 ${
                          isOpen ? 'rotate-180 text-[#143D30]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-2 border-t border-[#F0ECE3]">
                        <ul className="space-y-2 mb-4">
                          {item.topics.map((topic, tIdx) => (
                            <li
                              key={tIdx}
                              className="flex items-center gap-2.5 text-sm text-[#52525B]"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#143D30]" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#143D30]/8 text-xs font-semibold text-[#143D30]">
                          <Layers className="w-3.5 h-3.5" />
                          <span>Deliverable: {item.deliverable}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Sticky Sidebar Card */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
          <div className="bg-white rounded-[1.75rem] border border-[#E7E2D8] p-7 shadow-[0_18px_45px_rgba(24,24,27,0.06)]">
            <div className="flex items-baseline justify-between mb-6 pb-5 border-b border-[#F0ECE3]">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#52525B] block">
                  Tuition
                </span>
                <span className="font-serif text-4xl font-bold text-[#143D30]">
                  {course.price}
                </span>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FAF8F5] text-[#C2410C] border border-[#E7E2D8]">
                Limited Seats
              </span>
            </div>

            <div className="space-y-3.5 text-sm text-[#52525B] mb-7">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#C2410C]" />
                  Next Cohort
                </span>
                <span className="font-semibold text-[#18181B]">{course.nextCohort}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C2410C]" />
                  Live Sessions
                </span>
                <span className="font-semibold text-[#18181B]">{course.liveHours}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#C2410C]" />
                  Projects
                </span>
                <span className="font-semibold text-[#18181B]">{course.projectsCount}</span>
              </div>
            </div>

            <MagneticButton
              onClick={() => onEnroll(course.title)}
              className="w-full btn-sweep rounded-full bg-[#143D30] py-4 text-sm font-semibold text-white text-center shadow-md"
            >
              Reserve Your Seat
            </MagneticButton>
          </div>

          {/* Instructor Mini Card */}
          <div className="bg-white rounded-[1.75rem] border border-[#E7E2D8] p-6 flex items-center gap-4">
            <img
              src={course.instructorImage}
              alt={course.instructor}
              className="w-16 h-16 rounded-2xl object-cover shrink-0"
            />
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C2410C]">
                Instructor
              </div>
              <div className="font-serif text-lg font-semibold text-[#18181B]">
                {course.instructor}
              </div>
              <div className="text-xs text-[#52525B]">{course.instructorRole}</div>
            </div>
          </div>
        </aside>
      </div>

      {/* Other Courses Switcher */}
      <section className="pt-16 border-t border-[#E7E2D8]">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#18181B]">
            Explore Other Courses
          </h2>
          <button
            onClick={onBackHome}
            className="hover-underline text-sm font-semibold text-[#143D30] cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {otherCourses.map((other) => (
            <div
              key={other.id}
              onClick={() => onNavigateCourse(other.id)}
              className="group bg-white rounded-3xl border border-[#E7E2D8] overflow-hidden hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(20,61,48,0.12)] hover:border-[#143D30]/40 transition-all duration-400 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="h-40 overflow-hidden bg-[#F2EDE4]">
                  <img
                    src={other.image}
                    alt={other.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C2410C] block mb-1">
                    {other.category} • {other.duration}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-[#18181B] group-hover:text-[#143D30] transition-colors">
                    {other.title}
                  </h3>
                </div>
              </div>
              <div className="px-5 pb-5 flex items-center justify-between text-xs font-semibold text-[#143D30]">
                <span>{other.price}</span>
                <span className="inline-flex items-center gap-1">
                  Open Course <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
