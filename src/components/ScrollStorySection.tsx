import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Sparkles, ArrowRight, ArrowDown } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Act {
  num: string;
  tag: string;
  title: string;
  body: string;
  image: string;
  metric: string;
}

const ACTS: Act[] = [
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

// Deterministic Hermite smoothstep math from ScaleFlow Master Studio Blueprint
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => {
  const c = clamp(x);
  return c * c * (3 - 2 * c);
};
const mix = (a: number, b: number, r: number) => a + (b - a) * r;

interface ScrollStorySectionProps {
  onOpenEnroll: () => void;
}

export const ScrollStorySection: React.FC<ScrollStorySectionProps> = ({
  onOpenEnroll,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const pointerRef = useRef({ mx: 0, my: 0, tx: 0, ty: 0 });
  const playRef = useRef({ n: 0 });

  const [activeAct, setActiveAct] = useState(0);
  const [progressPct, setProgressPct] = useState(0);

  // Preload all 3 high-res act photographs into offscreen Image objects
  useEffect(() => {
    imagesRef.current = ACTS.map((act) => {
      const img = new Image();
      img.src = act.image;
      return img;
    });
  }, []);

  const drawFrame = (p: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    if (W === 0 || H === 0) return;

    // Smooth pointer parallax easing
    pointerRef.current.mx += (pointerRef.current.tx - pointerRef.current.mx) * 0.08;
    pointerRef.current.my += (pointerRef.current.ty - pointerRef.current.my) * 0.08;
    const { mx, my } = pointerRef.current;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#0D2920';
    ctx.fillRect(0, 0, W, H);

    const drawCover = (
      img: HTMLImageElement | undefined,
      alpha: number,
      scale: number,
      offsetX = 0,
      clipRadiusRatio?: number
    ) => {
      if (!img || !img.complete || img.naturalWidth === 0 || alpha <= 0.002) return;
      ctx.save();
      ctx.globalAlpha = alpha;

      if (clipRadiusRatio !== undefined) {
        ctx.beginPath();
        const maxR = Math.hypot(W, H) * 0.65;
        ctx.arc(W * 0.5, H * 0.5, Math.max(1, maxR * clipRadiusRatio), 0, Math.PI * 2);
        ctx.clip();
      }

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = W / H;
      let drawW = W;
      let drawH = H;
      if (canvasRatio > imgRatio) {
        drawH = W / imgRatio;
      } else {
        drawW = H * imgRatio;
      }

      drawW *= scale;
      drawH *= scale;

      const x = (W - drawW) * 0.5 + mx * 18 + offsetX;
      const y = (H - drawH) * 0.5 + my * 14;
      ctx.drawImage(img, x, y, drawW, drawH);
      ctx.restore();
    };

    // Act 0 (0 -> 1): Ken Burns zoom + subtle horizontal pan
    const t0 = clamp(p);
    drawCover(imagesRef.current[0], 1, mix(1.04, 1.16, t0), mix(0, -24, t0));

    // Act 1 (1 -> 2): Circular Iris Wipe Reveal driven by scroll
    const w1 = smooth((p - 0.85) / 0.85);
    if (w1 > 0.002) {
      drawCover(
        imagesRef.current[1],
        Math.min(1, w1 * 1.4),
        mix(1.14, 1.04, w1),
        mix(30, 0, w1),
        w1
      );
    }

    // Act 2 (2 -> 3): Circular Iris Wipe + Warm Editorial Zoom
    const w2 = smooth((p - 1.85) / 0.85);
    if (w2 > 0.002) {
      drawCover(
        imagesRef.current[2],
        Math.min(1, w2 * 1.4),
        mix(1.15, 1.03, w2),
        mix(-25, 0, w2),
        w2
      );
    }

    // Deep Forest Editorial Gradient Scrim for crisp DOM typography
    const grad = ctx.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, 'rgba(13, 41, 32, 0.92)');
    grad.addColorStop(0.55, 'rgba(13, 41, 32, 0.72)');
    grad.addColorStop(1, 'rgba(13, 41, 32, 0.25)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  };

  useGSAP(
    () => {
      const canvas = canvasRef.current;
      const stage = stageRef.current;
      if (!canvas || !stage) return;

      const sizeCanvas = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.7, 2100 / Math.max(window.innerWidth, window.innerHeight));
        const rect = stage.getBoundingClientRect();
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        drawFrame(playRef.current.n);
      };

      sizeCanvas();

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        drawFrame(0);
        return;
      }

      const tween = gsap.to(playRef.current, {
        n: 3.0,
        ease: 'none',
        onUpdate: () => {
          const p = playRef.current.n;
          drawFrame(p);
          const norm = clamp(p / 3.0);
          if (railRef.current) {
            railRef.current.style.transform = `scaleX(${norm})`;
          }
          setProgressPct(Math.round(norm * 100));
          const idx = Math.min(ACTS.length - 1, Math.floor((p / 3.0) * ACTS.length));
          setActiveAct(idx);
        },
        scrollTrigger: {
          trigger: stage,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 2.6)}`,
          onRefresh: sizeCanvas,
        },
      });

      triggerRef.current = tween.scrollTrigger || null;

      let resizeTimer: number;
      const onResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          sizeCanvas();
          ScrollTrigger.refresh();
        }, 120);
      };
      window.addEventListener('resize', onResize);

      return () => {
        window.removeEventListener('resize', onResize);
        window.clearTimeout(resizeTimer);
      };
    },
    { scope: sectionRef }
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.tx = (e.clientX - rect.left) / rect.width - 0.5;
    pointerRef.current.ty = (e.clientY - rect.top) / rect.height - 0.5;
    drawFrame(playRef.current.n);
  };

  const jumpToNextBeat = () => {
    const st = triggerRef.current;
    if (!st) return;
    const nextIdx = (activeAct + 1) % ACTS.length;
    const targetProgress = (nextIdx + 0.35) / ACTS.length;
    const scrollTarget = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: scrollTarget, behavior: 'smooth' });
  };

  const current = ACTS[activeAct];

  return (
    <section ref={sectionRef} className="relative bg-[#0D2920] text-white">
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        className="relative w-full h-[100svh] min-h-[620px] overflow-hidden flex items-center"
      >
        {/* Full-Bleed 2D Canvas Driven by GSAP ScrollTrigger */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        {/* Editorial DOM Overlay Layer */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FDE68A] mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>GSAP ScrollTrigger Stage • Chapter {current.num} / 03</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold text-white leading-[1.08] mb-5 transition-all duration-300">
              {current.title}
            </h2>

            <p className="text-emerald-100/85 text-base sm:text-lg max-w-xl leading-relaxed mb-7">
              {current.body}
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-8">
              <span className="px-4 py-2 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-xs font-semibold text-[#FDE68A]">
                {current.metric}
              </span>
              <span className="font-mono text-xs text-emerald-100/75">
                SCRUBBED: {progressPct}%
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={onOpenEnroll}
                className="group inline-flex items-center gap-2.5 rounded-full bg-white text-[#143D30] px-7 py-3.5 text-sm font-semibold hover:bg-[#FDE68A] transition-colors"
              >
                <span>Join Next Cohort</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>

              <button
                type="button"
                onClick={jumpToNextBeat}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/25 px-5 py-3.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <span>Next Chapter</span>
                <ArrowDown className="w-4 h-4 text-[#FDE68A]" />
              </button>
            </div>
          </div>

          {/* Right Beat Indicator Pills */}
          <div className="hidden lg:flex lg:col-span-5 flex-col items-end gap-3">
            {ACTS.map((act, idx) => (
              <div
                key={act.num}
                className={`w-72 rounded-2xl p-4 backdrop-blur-xl border transition-all duration-300 ${
                  activeAct === idx
                    ? 'bg-white/18 border-[#FDE68A]/70 shadow-[0_18px_40px_rgba(0,0,0,0.28)] scale-[1.03]'
                    : 'bg-white/6 border-white/12 opacity-65'
                }`}
              >
                <div className="text-[10px] font-semibold uppercase tracking-widest text-[#FDE68A] mb-1">
                  Chapter {act.num}
                </div>
                <div className="font-serif text-base font-medium text-white">
                  {act.tag}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Hairline Scrubbed Progress Rail */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/15 z-20">
          <div
            ref={railRef}
            className="h-full bg-[#FDE68A] origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </section>
  );
};
