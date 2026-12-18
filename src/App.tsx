import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Play, Award, Video, MessageSquare, Briefcase, Globe } from 'lucide-react';
import { COURSES_DATA } from './data/courses';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { HeroCourseDeck } from './components/HeroCourseDeck';
import { MagneticButton } from './components/MagneticButton';
import { TextReveal } from './components/TextReveal';
import { CoursesCatalog } from './components/CoursesCatalog';
import { ScrollStorySection } from './components/ScrollStorySection';
import { LearningExperience } from './components/LearningExperience';
import { MentorsSection } from './components/MentorsSection';
import { CourseDetailPage } from './components/CourseDetailPage';
import { Footer } from './components/Footer';
import { EnrollModal } from './components/EnrollModal';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_SUBJECTS = [
  'PRODUCT DESIGN',
  'LEADERSHIP & STRATEGY',
  'APPLIED DATA SCIENCE',
  'VISUAL STORYTELLING',
  'BRAND ARCHITECTURE',
  'EXECUTIVE COMMUNICATION',
  'CREATIVE DIRECTION',
  'SYSTEMS THINKING',
];

function getCourseIdFromPath(): string | null {
  const match = window.location.pathname.match(/^\/courses\/([^/]+)\/?$/);
  if (!match) return null;
  const slug = match[1];
  return COURSES_DATA.some((c) => c.id === slug) ? slug : null;
}

export function App() {
  const [activeCourseId, setActiveCourseId] = useState<string | null>(() =>
    getCourseIdFromPath()
  );
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onPopState = () => {
      setActiveCourseId(getCourseIdFromPath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Hero scrubbed parallax + Editorial Trust Bar + Final CTA scrubbed scale
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        if (document.querySelector('#hero-parallax-deck')) {
          gsap.to('#hero-parallax-deck', {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: '#hero',
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
        if (document.querySelector('#hero-copy-parallax')) {
          gsap.to('#hero-copy-parallax', {
            y: -28,
            opacity: 0.45,
            ease: 'none',
            scrollTrigger: {
              trigger: '#hero',
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
        if (document.querySelector('#trust-bar')) {
          gsap.fromTo(
            '.trust-pillar',
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: '#trust-bar',
                start: 'top 88%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
        if (document.querySelector('#final-cta-card')) {
          gsap.fromTo(
            '#final-cta-card',
            { scale: 0.9, y: 40 },
            {
              scale: 1,
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: '#final-cta-card',
                start: 'top 90%',
                end: 'top 40%',
                scrub: 1,
              },
            }
          );
        }
      }
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const navigateToCourse = (courseId: string) => {
    window.history.pushState({}, '', `/courses/${courseId}`);
    setActiveCourseId(courseId);
  };

  const navigateHome = () => {
    window.history.pushState({}, '', '/');
    setActiveCourseId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEnroll = (courseTitle?: string) => {
    setSelectedCourse(courseTitle);
    setEnrollOpen(true);
  };

  const activeCourse = activeCourseId
    ? COURSES_DATA.find((c) => c.id === activeCourseId) || null
    : null;

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#18181B] relative overflow-x-clip">
      <CustomCursor />
      <Navbar
        onOpenEnroll={() => handleOpenEnroll(activeCourse?.title)}
        onNavigateHome={navigateHome}
        onOpenCoursePage={navigateToCourse}
      />

      {activeCourse ? (
        <CourseDetailPage
          course={activeCourse}
          onBackHome={navigateHome}
          onNavigateCourse={navigateToCourse}
          onEnroll={(title) => handleOpenEnroll(title)}
        />
      ) : (
        <>
          {/* HERO SECTION */}
          <section
            id="hero"
            className="relative min-h-screen flex items-center pt-28 pb-16 px-6 max-w-7xl mx-auto"
          >
            <div className="pointer-events-none absolute top-24 left-10 w-[380px] h-[380px] rounded-full bg-[#143D30]/[0.06] blur-[120px]" />
            <div className="pointer-events-none absolute bottom-12 right-12 w-[360px] h-[360px] rounded-full bg-[#C2410C]/[0.07] blur-[120px]" />

            <div className="grid lg:grid-cols-12 gap-12 items-center w-full z-10">
              <div id="hero-copy-parallax" className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E2D8] text-xs font-semibold text-[#143D30] mb-7 shadow-xs">
                  <Award className="w-3.5 h-3.5 text-[#C2410C]" />
                  <span>SPRING COHORT • ENROLLMENT OPEN</span>
                </div>

                <TextReveal
                  as="h1"
                  immediate
                  stagger={0.06}
                  className="font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-tight text-[#18181B] leading-[1.06] mb-6"
                >
                  Learn with depth, craft, and purpose.
                </TextReveal>

                <TextReveal
                  as="p"
                  immediate
                  delay={0.35}
                  stagger={0.02}
                  className="text-[#52525B] text-base sm:text-xl max-w-xl leading-relaxed mb-10"
                >
                  Cohort-based courses in design, leadership, data, and storytelling—taught live by world-class practitioners.
                </TextReveal>

                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton
                    onClick={() => handleOpenEnroll(undefined)}
                    className="group btn-sweep inline-flex items-center gap-2.5 rounded-full bg-[#143D30] px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-[0_14px_30px_rgba(20,61,48,0.22)] transition-all"
                  >
                    <span>Explore Enrollment</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </MagneticButton>

                  <a
                    href="#courses"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-white border border-[#E7E2D8] px-6 py-4 text-sm sm:text-base font-semibold text-[#18181B] hover:border-[#143D30] hover:bg-[#143D30]/[0.04] hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Play className="w-4 h-4 text-[#C2410C] transition-transform duration-300 group-hover:scale-125" />
                    <span>Browse Courses</span>
                  </a>
                </div>

                {/* Key Metrics */}
                <div className="mt-12 pt-8 border-t border-[#E7E2D8] grid grid-cols-3 gap-6 max-w-lg">
                  <div>
                    <div className="font-serif text-2xl sm:text-3xl font-bold text-[#143D30]">
                      18.4k
                    </div>
                    <div className="text-xs font-medium text-[#52525B] mt-1">
                      Global Alumni
                    </div>
                  </div>
                  <div>
                    <div className="font-serif text-2xl sm:text-3xl font-bold text-[#C2410C]">
                      4.9/5
                    </div>
                    <div className="text-xs font-medium text-[#52525B] mt-1">
                      Course Rating
                    </div>
                  </div>
                  <div>
                    <div className="font-serif text-2xl sm:text-3xl font-bold text-[#18181B]">
                      94%
                    </div>
                    <div className="text-xs font-medium text-[#52525B] mt-1">
                      Completion Rate
                    </div>
                  </div>
                </div>
              </div>

              {/* 3D Perspective Real Photography & Course Deck */}
              <div id="hero-parallax-deck" className="lg:col-span-6">
                <HeroCourseDeck onOpenCoursePage={navigateToCourse} />
              </div>
            </div>
          </section>

          {/* SUBJECT MARQUEE */}
          <div className="border-y border-[#E7E2D8] bg-white py-5 overflow-hidden">
            <div className="animate-marquee flex items-center gap-10">
              {[...MARQUEE_SUBJECTS, ...MARQUEE_SUBJECTS].map((item, idx) => (
                <div key={idx} className="flex items-center gap-10 shrink-0">
                  <span className="font-serif italic text-base sm:text-lg font-medium tracking-wide text-[#3F3F46]">
                    {item}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C2410C]" />
                </div>
              ))}
            </div>
          </div>

          {/* EDITORIAL TRUST BAR (Aurum Benchmark Rhythm) */}
          <div id="trust-bar" className="bg-[#143D30] text-white border-y border-white/10">
            <div className="max-w-6xl mx-auto px-6 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="trust-pillar flex items-start gap-3">
                <Video className="w-5 h-5 text-[#FDE68A] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-white">
                    Live Studio Cohorts
                  </div>
                  <div className="text-xs text-emerald-100/75 mt-0.5">
                    Interactive weekly sessions
                  </div>
                </div>
              </div>
              <div className="trust-pillar flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-[#FDE68A] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-white">
                    Direct Critique
                  </div>
                  <div className="text-xs text-emerald-100/75 mt-0.5">
                    Feedback from senior leads
                  </div>
                </div>
              </div>
              <div className="trust-pillar flex items-start gap-3">
                <Briefcase className="w-5 h-5 text-[#FDE68A] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-white">
                    Portfolio Capstones
                  </div>
                  <div className="text-xs text-emerald-100/75 mt-0.5">
                    Real-world flagship projects
                  </div>
                </div>
              </div>
              <div className="trust-pillar flex items-start gap-3">
                <Globe className="w-5 h-5 text-[#FDE68A] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-white">
                    Global Network
                  </div>
                  <div className="text-xs text-emerald-100/75 mt-0.5">
                    18,400+ alumni worldwide
                  </div>
                </div>
              </div>
            </div>
          </div>

          <CoursesCatalog onOpenCoursePage={navigateToCourse} />
          <ScrollStorySection onOpenEnroll={() => handleOpenEnroll(undefined)} />
          <LearningExperience />
          <MentorsSection />

          {/* FINAL CTA */}
          <section className="py-24 px-6 max-w-5xl mx-auto">
            <div id="final-cta-card" className="bg-[#143D30] text-white rounded-[2.25rem] p-10 sm:p-16 text-center relative overflow-hidden shadow-[0_28px_70px_rgba(20,61,48,0.22)]">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FDE68A] block mb-4">
                Start Learning Today
              </span>
              <TextReveal
                as="h2"
                className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-2xl mx-auto leading-[1.1] mb-6"
              >
                Invest in skills that compound for a lifetime.
              </TextReveal>
              <p className="text-emerald-100/80 max-w-xl mx-auto mb-9 text-base">
                Join our upcoming spring cohort and learn alongside ambitious designers, leaders, and creators.
              </p>
              <MagneticButton
                onClick={() => handleOpenEnroll(undefined)}
                className="group inline-flex items-center gap-2.5 rounded-full bg-white text-[#143D30] px-8 py-4 text-sm sm:text-base font-semibold hover:bg-[#FDE68A] transition-colors"
              >
                <span>Reserve Your Seat</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </MagneticButton>
            </div>
          </section>
        </>
      )}

      {/* FOOTER */}
      <Footer
        onNavigateHome={navigateHome}
        onOpenCoursePage={navigateToCourse}
        onOpenEnroll={() => handleOpenEnroll(activeCourse?.title)}
      />

      <EnrollModal
        isOpen={enrollOpen}
        initialCourse={selectedCourse}
        onClose={() => setEnrollOpen(false)}
      />
    </div>
  );
}

export default App;
