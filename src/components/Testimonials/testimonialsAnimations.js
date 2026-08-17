/* ═══════════════════════════════════════════════════
   testimonialsAnimations.js
   GSAP sequence for Testimonials section entrance
   ═══════════════════════════════════════════════════ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createTestimonialsAnimations({
  section,
  eyebrow,
  title,
  subtitle,
  carousel,
  ctaBar,
  trustRibbon,
}) {
  if (!section) return () => {};

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animTargets = [eyebrow, title, subtitle, carousel, ctaBar, trustRibbon].filter(Boolean);

  if (prefersReducedMotion) {
    gsap.set(animTargets, { opacity: 1, y: 0 });
    return () => {};
  }

  /* Set initial states */
  gsap.set([eyebrow, title, subtitle].filter(Boolean), { opacity: 0, y: 24 });
  if (carousel) gsap.set(carousel, { opacity: 0, scale: 0.96, y: 30 });
  gsap.set([ctaBar, trustRibbon].filter(Boolean), { opacity: 0, y: 20 });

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
    duration: 0.5,
  })
    .to(
      title,
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
      },
      '-=0.3'
    )
    .to(
      subtitle,
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
      },
      '-=0.4'
    )
    .to(
      carousel,
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.7,
        ease: 'back.out(1.2)',
      },
      '-=0.3'
    )
    .to(
      ctaBar,
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
      },
      '-=0.3'
    );

  if (trustRibbon) {
    tl.to(
      trustRibbon,
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
      },
      '-=0.3'
    );
  }

  return () => {
    if (tl.scrollTrigger) tl.scrollTrigger.kill();
    tl.kill();
  };
}
