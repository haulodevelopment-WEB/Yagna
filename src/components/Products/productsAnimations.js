/* ═══════════════════════════════════════════════════
   productsAnimations.js
   Pinned scroll sequence:
     0%  → Stacked deck (CSS default)
     33% → Fan-out spread with rotation
     66% → Full horizontal row, rotation 0, clean grid
   100% → Unpin, continue scrolling
   ═══════════════════════════════════════════════════ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createProductsSequence({
  section,
  eyebrow,
  headline,
  subtitle,
  cardsGrid,
  cards,
  bottomWrap,
}) {
  if (!section) return () => {};

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    gsap.set([eyebrow, headline, subtitle, bottomWrap], { opacity: 1, y: 0 });
    return () => {};
  }

  const cleanups = [];

  /* ── Phase 1: Header entrance (non-pinned, play once) ── */
  gsap.set([eyebrow, headline, subtitle], { opacity: 0, y: 24, filter: 'blur(6px)' });
  gsap.set(bottomWrap, { opacity: 0, y: 20 });

  const headerTl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
    defaults: { ease: 'power3.out' },
  });

  headerTl
    .to(eyebrow, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.5 })
    .to(headline, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6 }, '-=0.3')
    .to(subtitle, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.5 }, '-=0.4');

  cleanups.push(() => {
    if (headerTl.scrollTrigger) headerTl.scrollTrigger.kill();
    headerTl.kill();
  });

  /* ── Pinned Card Sequence: Stack → Fan → Grid ──── */
  if (cards.length > 0 && cardsGrid) {
    // Fan positions (intermediate)
    const fanPositions = [
      { x: -160, rotation: -12 },
      { x: -55,  rotation: -4  },
      { x: 55,   rotation: 4   },
      { x: 160,  rotation: 12  },
    ];

    // Final grid positions (evenly spaced row with 28px gap between cards)
    const gridPositions = [
      { x: -492, rotation: 0 },
      { x: -164, rotation: 0 },
      { x: 164,  rotation: 0 },
      { x: 492,  rotation: 0 },
    ];

    const cardsTl = gsap.timeline({
      scrollTrigger: {
        trigger: cardsGrid,
        start: 'top 60%',
        end: '+=900',
        scrub: 0.6,
        pin: section,
        pinSpacing: true,
      },
    });

    /* Step 1: Stack → Fan (0% → 40% of scroll) */
    cards.forEach((card, i) => {
      cardsTl.to(
        card,
        {
          x: fanPositions[i].x,
          rotation: fanPositions[i].rotation,
          duration: 4,
          ease: 'power2.out',
        },
        0
      );
    });

    /* Step 2: Fan → Grid (40% → 80% of scroll) */
    cards.forEach((card, i) => {
      cardsTl.to(
        card,
        {
          x: gridPositions[i].x,
          rotation: gridPositions[i].rotation,
          duration: 4,
          ease: 'power2.inOut',
        },
        4.5
      );
    });

    /* Step 3: Brief hold at grid position (80% → 100%) */
    cardsTl.to({}, { duration: 2 });

    cleanups.push(() => {
      if (cardsTl.scrollTrigger) cardsTl.scrollTrigger.kill();
      cardsTl.kill();
    });
  }

  /* ── Bottom CTA entrance ──────────────────────── */
  const bottomTl = gsap.timeline({
    scrollTrigger: {
      trigger: bottomWrap,
      start: 'top 90%',
      toggleActions: 'play none none none',
    },
    defaults: { ease: 'power3.out' },
  });

  bottomTl.to(bottomWrap, { opacity: 1, y: 0, duration: 0.6 });

  cleanups.push(() => {
    if (bottomTl.scrollTrigger) bottomTl.scrollTrigger.kill();
    bottomTl.kill();
  });

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
