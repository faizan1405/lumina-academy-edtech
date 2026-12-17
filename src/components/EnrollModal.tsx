import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  X,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Calendar,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { COURSES_DATA } from '../data/courses';
import { MagneticButton } from './MagneticButton';

interface EnrollModalProps {
  isOpen: boolean;
  initialCourse?: string;
  onClose: () => void;
}

const GOALS = [
  'Career Transition',
  'Deep Skill Mastery',
  'Leadership & Strategy',
  'Portfolio & Craft',
];

const LEVELS = ['Foundational', 'Intermediate (2–4 yrs)', 'Senior / Lead (5+ yrs)'];

const SCHEDULES = [
  'Weekday Evenings (Live)',
  'Weekend Studio Intensive',
  'Flexible + 1-on-1 Office Hours',
];

export const EnrollModal: React.FC<EnrollModalProps> = ({
  isOpen,
  initialCourse,
  onClose,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedCourseTitle, setSelectedCourseTitle] = useState(
    initialCourse || COURSES_DATA[0].title
  );
  const [goal, setGoal] = useState(GOALS[0]);
  const [level, setLevel] = useState(LEVELS[1]);
  const [schedule, setSchedule] = useState(SCHEDULES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');

  const modalRef = useRef<HTMLDivElement>(null);
  const stepContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialCourse) setSelectedCourseTitle(initialCourse);
  }, [initialCourse]);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { y: 28, scale: 0.96, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out' }
      );
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && stepContentRef.current) {
      gsap.fromTo(
        stepContentRef.current,
        { x: 24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.35, ease: 'power3.out' }
      );
    }
  }, [step, isOpen]);

  if (!isOpen) return null;

  const activeCourse =
    COURSES_DATA.find((c) => c.title === selectedCourseTitle) || COURSES_DATA[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(4);
  };

  const resetAndClose = () => {
    setStep(1);
    setName('');
    setEmail('');
    setPhone('');
    setNote('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#18181B]/55 backdrop-blur-md overflow-y-auto">
      <div
        ref={modalRef}
        className="bg-white rounded-[2rem] border border-[#E7E2D8] w-full max-w-4xl overflow-hidden shadow-[0_32px_90px_rgba(20,61,48,0.28)] grid md:grid-cols-12 relative my-auto"
      >
        <button
          onClick={resetAndClose}
          aria-label="Close inquiry modal"
          className="absolute top-5 right-5 z-20 w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#E7E2D8] flex items-center justify-center text-[#52525B] hover:text-[#18181B] hover:rotate-90 transition-all duration-300 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Editorial Preview Pane */}
        <div className="md:col-span-5 bg-[#143D30] text-white p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#C2410C]/30 blur-3xl" />

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#FDE68A] text-[11px] font-semibold uppercase tracking-wider mb-6">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Admissions &amp; Inquiry</span>
            </div>

            <div className="rounded-2xl overflow-hidden h-40 mb-5 border border-white/15">
              <img
                src={activeCourse.image}
                alt={activeCourse.title}
                className="w-full h-full object-cover transition-all duration-500"
              />
            </div>

            <span className="text-[11px] uppercase tracking-wider text-emerald-200/80 block mb-1">
              Selected Program
            </span>
            <h4 className="font-serif text-2xl font-semibold leading-snug mb-3">
              {activeCourse.title}
            </h4>

            <div className="space-y-2 text-xs text-emerald-100/85">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-[#FDE68A]" />
                <span>Next Cohort: {activeCourse.nextCohort}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#FDE68A]" />
                <span>
                  {activeCourse.duration} • {activeCourse.liveHours}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-white/15">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-emerald-100/80">Cohort Seat Availability</span>
              <span className="font-semibold text-[#FDE68A]">6 seats left</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
              <div className="h-full w-[82%] rounded-full bg-[#FDE68A] transition-all duration-500" />
            </div>
            <div className="flex items-center gap-2 mt-4 text-[11px] text-emerald-100/75">
              <ShieldCheck className="w-4 h-4 text-[#FDE68A] shrink-0" />
              <span>Includes 14-day tuition guarantee &amp; syllabus guide</span>
            </div>
          </div>
        </div>

        {/* Right Interactive Multi-Step Form */}
        <div className="md:col-span-7 p-7 sm:p-9 bg-[#FAF8F5] flex flex-col justify-between min-h-[500px]">
          {step < 4 && (
            <div>
              {/* Step Progress Header */}
              <div className="flex items-center justify-between mb-6 pr-8">
                <div className="flex items-center gap-2">
                  {[1, 2, 3].map((num) => (
                    <div
                      key={num}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        step >= num ? 'w-8 bg-[#143D30]' : 'w-4 bg-[#E7E2D8]'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#52525B]">
                  Step {step} of 3
                </span>
              </div>
            </div>
          )}

          <div ref={stepContentRef} className="flex-1 flex flex-col justify-center">
            {step === 1 && (
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#18181B] mb-2">
                  Which program sparks your interest?
                </h3>
                <p className="text-sm text-[#52525B] mb-5">
                  Select a course and your primary learning goal.
                </p>

                <div className="grid sm:grid-cols-2 gap-2.5 mb-6">
                  {COURSES_DATA.map((c) => {
                    const selected = c.title === selectedCourseTitle;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setSelectedCourseTitle(c.title)}
                        className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                          selected
                            ? 'bg-white border-[#143D30] shadow-sm ring-1 ring-[#143D30]'
                            : 'bg-white/60 border-[#E7E2D8] hover:border-[#143D30]/40'
                        }`}
                      >
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-[#C2410C]">
                          {c.category} • {c.price}
                        </div>
                        <div className="text-sm font-semibold text-[#18181B] mt-0.5 leading-snug">
                          {c.title}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <label className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-2.5">
                  Primary Goal
                </label>
                <div className="flex flex-wrap gap-2 mb-7">
                  {GOALS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGoal(g)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        goal === g
                          ? 'bg-[#143D30] text-white'
                          : 'bg-white text-[#52525B] border border-[#E7E2D8] hover:border-[#143D30]/40'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>

                <div className="flex justify-end">
                  <MagneticButton
                    type="button"
                    onClick={() => setStep(2)}
                    className="btn-sweep inline-flex items-center gap-2 rounded-full bg-[#143D30] text-white px-7 py-3.5 text-sm font-semibold"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#18181B] mb-2">
                  Tailor your cohort experience.
                </h3>
                <p className="text-sm text-[#52525B] mb-6">
                  This helps our admissions advisor match you with the right peer group.
                </p>

                <label className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-2.5">
                  Current Experience Level
                </label>
                <div className="grid gap-2.5 mb-6">
                  {LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLevel(lvl)}
                      className={`text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all cursor-pointer flex items-center justify-between ${
                        level === lvl
                          ? 'bg-white border-[#143D30] text-[#18181B] ring-1 ring-[#143D30]'
                          : 'bg-white/60 border-[#E7E2D8] text-[#52525B] hover:border-[#143D30]/40'
                      }`}
                    >
                      <span>{lvl}</span>
                      {level === lvl && (
                        <CheckCircle2 className="w-4 h-4 text-[#143D30]" />
                      )}
                    </button>
                  ))}
                </div>

                <label className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-2.5">
                  Preferred Schedule
                </label>
                <div className="flex flex-wrap gap-2 mb-8">
                  {SCHEDULES.map((sch) => (
                    <button
                      key={sch}
                      type="button"
                      onClick={() => setSchedule(sch)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        schedule === sch
                          ? 'bg-[#143D30] text-white'
                          : 'bg-white text-[#52525B] border border-[#E7E2D8] hover:border-[#143D30]/40'
                      }`}
                    >
                      {sch}
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#52525B] hover:text-[#18181B] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <MagneticButton
                    type="button"
                    onClick={() => setStep(3)}
                    className="btn-sweep inline-flex items-center gap-2 rounded-full bg-[#143D30] text-white px-7 py-3.5 text-sm font-semibold"
                  >
                    <span>Almost Done</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                </div>
              </div>
            )}

            {step === 3 && (
              <form onSubmit={handleSubmit}>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#18181B] mb-2">
                  Where should we send your syllabus?
                </h3>
                <p className="text-sm text-[#52525B] mb-6">
                  Receive the full curriculum PDF, tuition breakdown, and scholarship options.
                </p>

                <div className="space-y-3.5 mb-6">
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#52525B] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Faizan Khan"
                        className="w-full rounded-xl bg-white border border-[#E7E2D8] px-4 py-3 text-sm text-[#18181B] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#143D30] focus:ring-1 focus:ring-[#143D30] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#52525B] mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl bg-white border border-[#E7E2D8] px-4 py-3 text-sm text-[#18181B] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#143D30] focus:ring-1 focus:ring-[#143D30] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#52525B] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl bg-white border border-[#E7E2D8] px-4 py-3 text-sm text-[#18181B] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#143D30] focus:ring-1 focus:ring-[#143D30] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#52525B] mb-1.5">
                      Any Questions for Admissions? (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Ask about scholarships, team discounts, or prerequisites..."
                      className="w-full rounded-xl bg-white border border-[#E7E2D8] px-4 py-2.5 text-sm text-[#18181B] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#143D30] focus:ring-1 focus:ring-[#143D30] transition-all resize-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#52525B] hover:text-[#18181B] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <MagneticButton
                    type="submit"
                    className="btn-sweep inline-flex items-center gap-2 rounded-full bg-[#143D30] text-white px-7 py-3.5 text-sm font-semibold shadow-md"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </MagneticButton>
                </div>
              </form>
            )}

            {step === 4 && (
              <div className="py-4 text-center">
                <div className="w-16 h-16 rounded-full bg-[#143D30]/10 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-9 h-9 text-[#143D30]" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#C2410C] block mb-2">
                  Inquiry Confirmed
                </span>
                <h3 className="font-serif text-3xl font-semibold text-[#18181B] mb-2">
                  Welcome to Lumina, {name}!
                </h3>
                <p className="text-sm text-[#52525B] mb-6 max-w-md mx-auto">
                  We have dispatched the full syllabus for{' '}
                  <strong className="text-[#18181B]">{activeCourse.title}</strong> to{' '}
                  <strong className="text-[#143D30]">{email}</strong>.
                </p>

                {/* Admission Summary Ticket */}
                <div className="bg-white rounded-2xl border border-[#E7E2D8] p-5 text-left text-xs space-y-2.5 mb-7 max-w-md mx-auto shadow-xs">
                  <div className="flex justify-between">
                    <span className="text-[#71717A]">Program</span>
                    <span className="font-semibold text-[#18181B]">
                      {activeCourse.title}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#71717A]">Goal</span>
                    <span className="font-semibold text-[#18181B]">{goal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#71717A]">Schedule</span>
                    <span className="font-semibold text-[#18181B]">{schedule}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#71717A]">Next Cohort</span>
                    <span className="font-semibold text-[#C2410C]">
                      {activeCourse.nextCohort}
                    </span>
                  </div>
                </div>

                <MagneticButton
                  type="button"
                  onClick={resetAndClose}
                  className="btn-sweep rounded-full bg-[#143D30] text-white px-8 py-3.5 text-sm font-semibold"
                >
                  Return to Academy
                </MagneticButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
