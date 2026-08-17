/* ═══════════════════════════════════════════════════
   faqAnimations.js
   GSAP sequence for FAQ section entrance
   ═══════════════════════════════════════════════════ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createFaqAnimations({
  section,
  eyebrow,
  title,
  subtitle,
  leftCard,
  rightList,
  banner,
}) {
  if (!section) return () => {};

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    gsap.set([eyebrow, title, subtitle, leftCard, rightList, banner], { opacity: 1, y: 0 });
    return () => {};
  }

  /* Set initial states */
  gsap.set([eyebrow, title, subtitle], { opacity: 0, y: 20, filter: 'blur(6px)' });
  gsap.set(leftCard, { opacity: 0, x: -30, scale: 0.96 });
  gsap.set(rightList, { opacity: 0, x: 30 });
  gsap.set(banner, { opacity: 0, y: 30 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 75%',
      toggleActions: 'play none none none',
    },
    defaults: { ease: 'power3.out' },
  });

  tl.to(eyebrow, {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    duration: 0.5,
  })
    .to(
      title,
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.6,
      },
      '-=0.3'
    )
    .to(
      subtitle,
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.5,
      },
      '-=0.4'
    )
    .to(
      leftCard,
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.7,
        ease: 'back.out(1.1)',
      },
      '-=0.2'
    )
    .to(
      rightList,
      {
        opacity: 1,
        x: 0,
        duration: 0.7,
      },
      '-=0.5'
    )
    .to(
      banner,
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
      },
      '-=0.3'
    );

  return () => {
    if (tl.scrollTrigger) tl.scrollTrigger.kill();
    tl.kill();
  };
}
