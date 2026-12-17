import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  children: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  variant?: 'words' | 'lines' | 'chars';
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  children,
  className = '',
  as: Tag = 'div',
  variant = 'words',
  delay = 0,
  stagger = 0.055,
  immediate = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      const targets = el.querySelectorAll('.reveal-token');
      if (!targets.length) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        gsap.set(targets, { yPercent: 0, skewY: 0, opacity: 1 });
        return;
      }

      const animConfig: gsap.TweenVars = {
        yPercent: 0,
        skewY: 0,
        opacity: 1,
        duration: 0.95,
        ease: 'power4.out',
        stagger,
        delay,
      };

      if (!immediate) {
        animConfig.scrollTrigger = {
          trigger: el,
          start: 'top 86%',
          once: true,
        };
      }

      gsap.fromTo(
        targets,
        { yPercent: 120, skewY: 4, opacity: 0 },
        animConfig
      );
    },
    { scope: containerRef, dependencies: [children, delay, stagger, immediate] }
  );

  const tokens =
    variant === 'lines'
      ? children.split('\n')
      : variant === 'chars'
        ? children.split('')
        : children.split(' ');

  return (
    <Tag ref={containerRef as React.RefObject<never>} className={className}>
      {tokens.map((token, idx) => (
        <span
          key={idx}
          className={`reveal-mask ${variant === 'chars' ? '' : 'mr-[0.26em] last:mr-0'}`}
        >
          <span className="reveal-token inline-block will-change-transform">
            {token === ' ' ? '\u00A0' : token}
          </span>
        </span>
      ))}
    </Tag>
  );
};
