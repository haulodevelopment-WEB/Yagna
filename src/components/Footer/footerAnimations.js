/* ═══════════════════════════════════════════════════
   footerAnimations.js
   GSAP sequence for Footer entrance animation
   ═══════════════════════════════════════════════════ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createFooterAnimations({
  footer,
  newsletter,
  columns,
  bottomBar,
}) {
  if (!footer) return () => {};

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    gsap.set([newsletter, columns, bottomBar], { opacity: 1, y: 0 });
    return () => {};
  }

  /* Set initial states */
  gsap.set(newsletter, { opacity: 0, y: 30, scale: 0.96 });
  gsap.set(columns, { opacity: 0, y: 30 });
  gsap.set(bottomBar, { opacity: 0, y: 15 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: footer,
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
    defaults: { ease: 'power3.out' },
  });

  tl.to(newsletter, {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 0.7,
    ease: 'back.out(1.1)',
  })
    .to(
      columns,
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
      },
      '-=0.3'
    )
    .to(
      bottomBar,
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
      },
      '-=0.3'
    );

  return () => {
    if (tl.scrollTrigger) tl.scrollTrigger.kill();
    tl.kill();
  };
}
