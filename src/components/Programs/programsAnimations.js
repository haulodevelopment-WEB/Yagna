/* ═══════════════════════════════════════════════════
   programsAnimations.js — GSAP ScrollTrigger Pinned Sequence
   
   Pins Section 5 in place as the user scrolls:
   - Scrolls through 4 Reel stages step-by-step
   - Updates active reel index & tab info on scroll
   - Unpins smoothly to proceed to next section after Reel 4
   ═══════════════════════════════════════════════════ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createProgramsSequence(refs, onActiveChange) {
  const {
    section,
    eyebrow,
    headline,
    subtitle,
    cardsGrid,
    viewBtn,
    trustRibbon,
  } = refs;

  if (!section) return () => {};

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    [eyebrow, headline, subtitle, viewBtn, trustRibbon, cardsGrid].forEach((el) => {
      if (el) gsap.set(el, { opacity: 1 });
    });
    return () => {};
  }

  // Initial reveal state
  gsap.set([eyebrow, headline, subtitle, cardsGrid, viewBtn, trustRibbon], { opacity: 1 });

  // ═══════════════════════════════════════════════
  // SCROLLTRIGGER PINNED REELS TIMELINE
  // ═══════════════════════════════════════════════

  const pinTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'center center',
      end: '+=2200',
      pin: true,
      scrub: 0.5,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        if (!onActiveChange) return;
        const progress = self.progress;
        // Divide progress into 4 steps for the 4 reels (0, 1, 2, 3)
        let step = Math.floor(progress * 4);
        if (step > 3) step = 3;
        onActiveChange(step);
      },
    },
  });

  return () => {
    if (pinTimeline.scrollTrigger) pinTimeline.scrollTrigger.kill();
    pinTimeline.kill();
  };
}
