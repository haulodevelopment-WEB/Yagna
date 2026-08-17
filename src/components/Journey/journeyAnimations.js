/* ═══════════════════════════════════════════════════
   journeyAnimations.js — Hanging Memory Cards GSAP
   Card drop physics, swing, parallax, scroll-driven
   ═══════════════════════════════════════════════════ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ── 1. Scroll-Driven Card Drop Sequence ──────────────────────────── */
export function createCardDropSequence(refs) {
  const {
    sectionRef,
    badgeRef,
    headlineWordsRef,
    subheadingRef,
    ropeRef,
    cardRefs,
    trustRef,
  } = refs;

  if (!sectionRef) return () => {};

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef,
      start: 'top 80%',
      end: 'top 10%',
      scrub: false,
      toggleActions: 'play none none reverse',
    },
  });

  // Badge
  if (badgeRef) {
    tl.fromTo(badgeRef,
      { opacity: 0, y: 30, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out' },
      0
    );
  }

  // Headline words
  if (headlineWordsRef && headlineWordsRef.length > 0) {
    tl.fromTo(headlineWordsRef,
      { opacity: 0, y: 25, rotateX: 30 },
      { opacity: 1, y: 0, rotateX: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' },
      0.15
    );
  }

  // Subheading
  if (subheadingRef) {
    tl.fromTo(subheadingRef,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
      0.4
    );
  }

  // Rope draws itself
  if (ropeRef) {
    const len = ropeRef.getTotalLength ? ropeRef.getTotalLength() : 1400;
    gsap.set(ropeRef, { strokeDasharray: len, strokeDashoffset: len });
    tl.to(ropeRef,
      { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' },
      0.5
    );
  }

  // Cards drop one by one
  if (cardRefs && cardRefs.length > 0) {
    cardRefs.forEach((card, i) => {
      if (!card) return;
      tl.fromTo(card,
        { opacity: 0, y: -60, scale: 0.85 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: 'back.out(1.4)',
        },
        0.8 + i * 0.15
      );
    });
  }

  // Trust strip
  if (trustRef) {
    tl.fromTo(trustRef,
      { opacity: 0, y: 30, filter: 'blur(12px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out' },
      1.8
    );
  }

  return () => {
    if (tl.scrollTrigger) tl.scrollTrigger.kill();
    tl.kill();
  };
}

/* ── 2. Depth Parallax (Mouse) ────────────────────────────────────── */
export function createDepthParallax(sectionRef, layers) {
  if (!sectionRef) return () => {};

  const handleMouseMove = (e) => {
    const rect = sectionRef.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    layers.forEach(({ el, factorX, factorY }) => {
      if (!el) return;
      gsap.to(el, {
        x: x * factorX,
        y: y * factorY,
        duration: 0.9,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });
  };

  const handleMouseLeave = () => {
    layers.forEach(({ el }) => {
      if (!el) return;
      gsap.to(el, { x: 0, y: 0, duration: 1.2, ease: 'power3.out', overwrite: 'auto' });
    });
  };

  sectionRef.addEventListener('mousemove', handleMouseMove);
  sectionRef.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    sectionRef.removeEventListener('mousemove', handleMouseMove);
    sectionRef.removeEventListener('mouseleave', handleMouseLeave);
  };
}
