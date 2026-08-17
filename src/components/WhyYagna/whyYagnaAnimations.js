/* ═══════════════════════════════════════════════════
   whyYagnaAnimations.js — Buttery Smooth Uniform 3D Scroll
   100% Seamless card transitions, zero dead zones, zero uneven jumps!
   Bouquet: Option B — Independent cinematic fixed-duration tween on snap.
   ═══════════════════════════════════════════════════ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * createWhyYagnaSequence
 * @param {{ sectionRef, headerRef, sceneRefs, calloutRef }} refs
 * @returns {Function} cleanup
 */
export function createWhyYagnaSequence({ sectionRef, headerRef, sceneRefs, calloutRef }) {
  if (!sectionRef) return () => {};

  // Clean up any existing sequence attached to this section
  if (typeof sectionRef._cleanupPreviousSequence === 'function') {
    sectionRef._cleanupPreviousSequence();
  }

  const scenes = (sceneRefs || []).filter(Boolean);
  const N = scenes.length;
  if (N < 4) return () => {};

  /* ── Helpers ────────────────────────────────────── */
  const getEls = (scene) => ({
    badge:    scene.querySelector('[data-copy-line="badge"]'),
    title:    scene.querySelector('[data-copy-line="title"]'),
    letters:  Array.from(scene.querySelectorAll('[data-letter]')),
    desc:     scene.querySelector('[data-copy-line="desc"]'),
    list:     Array.from(scene.querySelectorAll('[data-copy-line="list"] li, [data-copy-line="points"] > div')),
    drawback: scene.querySelector('[data-copy-line="drawback"]'),
    pills:    Array.from(scene.querySelectorAll('[data-copy-line="pills"] .pill')),
    image:    scene.querySelector('[data-image]'),
  });

  const activateDot = (idx) => {
    const tabs = sectionRef.querySelectorAll('[data-chapter-tab]');
    tabs.forEach((t, i) => {
      if (i === idx) {
        gsap.to(t, {
          background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
          color: '#FFFFFF',
          boxShadow: '0 6px 18px rgba(124, 58, 237, 0.4)',
          scale: 1.05,
          duration: 0.2,
          ease: 'power2.out',
        });
      } else {
        gsap.to(t, {
          background: 'transparent',
          color: '#475569',
          boxShadow: 'none',
          scale: 1.0,
          duration: 0.2,
          ease: 'power2.out',
        });
      }
    });
  };

  /* ── Bouquet Element (Chapter 4 Image) ─────────── */
  const bouquetEl = scenes[N - 1]?.querySelector('[data-image]');
  let bouquetTl = null; // reference to independent bouquet timeline

  const BOUQUET_HIDDEN = {
    scale: 0.1,
    z: -800,
    y: 200,
    opacity: 0,
    rotation: -25,
    filter: 'blur(20px)',
  };

  const resetBouquet = () => {
    if (!bouquetEl) return;
    if (bouquetTl) { bouquetTl.kill(); bouquetTl = null; }
    gsap.set(bouquetEl, BOUQUET_HIDDEN);
  };

  const playBouquetCinematic = () => {
    if (!bouquetEl) return;
    if (bouquetTl) bouquetTl.kill();

    bouquetTl = gsap.timeline({ defaults: { overwrite: 'auto' } })

      /* Stage 1 — Deep inside → Rocket slow to screen front */
      .fromTo(
        bouquetEl,
        { scale: 0.1, z: -800, y: 200, opacity: 0, rotation: -25, filter: 'blur(20px)' },
        {
          scale: 2.1,
          z: 650,
          y: -15,
          opacity: 1,
          rotation: -3,
          filter: 'blur(0px) drop-shadow(0 48px 96px rgba(124,58,237,0.52))',
          duration: 1.0,
          ease: 'power3.out',
        }
      )

      /* Stage 2 — Linger / hover at screen front (gift-like moment) */
      .to(bouquetEl, {
        scale: 1.95,
        y: -8,
        rotation: 0,
        filter: 'blur(0px) drop-shadow(0 56px 110px rgba(124,58,237,0.42))',
        duration: 0.35,
        ease: 'power1.inOut',
      })

      /* Stage 3 — Glide back & settle softly into card slot */
      .to(bouquetEl, {
        scale: 1.0,
        z: 0,
        y: 0,
        rotation: 0,
        filter: 'blur(0px) drop-shadow(0 12px 28px rgba(0,0,0,0.06))',
        duration: 0.75,
        ease: 'expo.inOut',
      });
  };

  /* ── Initial Scene Setup ───────────────────────── */
  scenes.forEach((scene, i) => {
    const { badge, letters, desc, list, drawback, pills, image } = getEls(scene);
    if (i === 0) {
      gsap.set(scene, { autoAlpha: 1, scale: 1.0, z: 0, y: 0, rotationX: 0, filter: 'blur(0px)' });
      if (badge)          gsap.set(badge,    { y: 0, opacity: 1 });
      if (letters.length) gsap.set(letters, { y: 0, rotation: 0, opacity: 1 });
      if (desc)           gsap.set(desc,     { y: 0, opacity: 1 });
      if (list.length)    gsap.set(list,  { y: 0, opacity: 1 });
      if (drawback)       gsap.set(drawback, { scale: 1, y: 0, opacity: 1 });
      if (pills.length)   gsap.set(pills,    { y: 0, scale: 1, opacity: 1 });
      if (image)          gsap.set(image,    { x: 0, y: 0, scale: 1, z: 0, opacity: 1, rotation: 0 });
    } else if (i === N - 1) {
      /* Chapter 4: scene hidden, bouquet starts deep inside */
      gsap.set(scene, { autoAlpha: 0, scale: 0.82, z: -220, y: 60, rotationX: 8, filter: 'blur(10px)' });
      if (badge)          gsap.set(badge,    { y: -20, opacity: 0 });
      if (letters.length) gsap.set(letters,  { y: 30, rotation: 8, opacity: 0 });
      if (desc)           gsap.set(desc,     { y: 20, opacity: 0 });
      if (list.length)    gsap.set(list,     { y: 15, opacity: 0 });
      if (pills.length)   gsap.set(pills,    { y: 15, scale: 0.85, opacity: 0 });
      if (image)          gsap.set(image,    BOUQUET_HIDDEN); // Start deep/hidden
    } else {
      gsap.set(scene, { autoAlpha: 0, scale: 0.82, z: -220, y: 60, rotationX: 8, filter: 'blur(10px)' });
      if (badge)          gsap.set(badge,    { y: -20, opacity: 0 });
      if (letters.length) gsap.set(letters,  { y: 30, rotation: 8, opacity: 0 });
      if (desc)           gsap.set(desc,     { y: 20, opacity: 0 });
      if (list.length)    gsap.set(list,     { y: 15, opacity: 0 });
      if (drawback)       gsap.set(drawback, { scale: 0.92, y: 15, opacity: 0 });
      if (pills.length)   gsap.set(pills,    { y: 15, scale: 0.85, opacity: 0 });
      if (image)          gsap.set(image,    { scale: 0.75, z: -150, opacity: 0, rotation: 6 });
    }
  });

  activateDot(0);

  if (calloutRef) gsap.set(calloutRef, { opacity: 0, y: 14 });

  /* ── Header Fade-In ─────────────────────────────── */
  if (headerRef) {
    gsap.fromTo(
      headerRef,
      { opacity: 0, y: -18 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.15 }
    );
  }

  /* ── Track last active chapter for backward-scroll bouquet reset ── */
  let lastActiveChapter = 0;

  /* ── Master Pin Scroll Timeline (Relaxed Slow Scroll) ── */
  const PIN_PX = N * 1800;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef,
      start: 'top top',
      end: `+=${PIN_PX}`,
      pin: true,
      scrub: 0.8,
      snap: {
        snapTo: 1 / (N - 1),
        duration: { min: 0.3, max: 0.65 },
        delay: 0.03,
        ease: 'power2.inOut',
      },
      onUpdate(self) {
        const p = self.progress;
        const activeIdx = Math.min(N - 1, Math.floor(p * (N - 1) + 0.35));
        activateDot(activeIdx);

        // Fire cinematic bouquet when user reaches chapter 4
        if (activeIdx === N - 1 && lastActiveChapter !== N - 1) {
          playBouquetCinematic();
        }

        // Reset bouquet if user scrolls backward away from chapter 4
        if (lastActiveChapter === N - 1 && activeIdx < N - 1) {
          resetBouquet();
        }
        lastActiveChapter = activeIdx;
      },
    },
  });

  // Attach smooth click handlers to chapter tabs
  const tabEls = sectionRef.querySelectorAll('[data-chapter-tab]');
  tabEls.forEach((t, idx) => {
    t.onclick = () => {
      if (tl.scrollTrigger) {
        const startPx = tl.scrollTrigger.start;
        const targetPx = startPx + (idx / (N - 1)) * PIN_PX;
        window.scrollTo({ top: targetPx + 10, behavior: 'smooth' });
      }
    };
  });

  /* ── Uniform 3D Morph Transitions ────────────────── */

  const stepDur = 1 / (N - 1);

  for (let i = 0; i < N - 1; i++) {
    const currScene = scenes[i];
    const nextScene = scenes[i + 1];
    const currE = getEls(currScene);
    const nextE = getEls(nextScene);

    const transitionStart = i * stepDur + stepDur * 0.35;
    const transitionDur   = stepDur * 0.65;

    /* 1. OUTGOING SCENE i */
    tl.to(
      currScene,
      {
        scale: 1.12,
        z: 220,
        y: -70,
        rotationX: -8,
        autoAlpha: 0,
        filter: 'blur(12px)',
        duration: transitionDur,
        ease: 'power1.inOut',
      },
      transitionStart
    );

    if (currE.badge) {
      tl.to(currE.badge, { y: -25, opacity: 0, duration: transitionDur * 0.5 }, transitionStart);
    }
    if (currE.letters.length) {
      tl.to(
        currE.letters,
        { y: -35, rotation: -6, opacity: 0, stagger: { amount: transitionDur * 0.3, from: 'end' } },
        transitionStart
      );
    }
    if (currE.desc) {
      tl.to(currE.desc, { y: -20, opacity: 0, duration: transitionDur * 0.5 }, transitionStart);
    }
    if (currE.image) {
      tl.to(
        currE.image,
        { scale: 1.15, z: 180, opacity: 0, rotation: -6, duration: transitionDur * 0.8 },
        transitionStart
      );
    }

    /* 2. INCOMING SCENE i + 1 */
    tl.set(nextScene, { autoAlpha: 1 }, transitionStart);

    tl.fromTo(
      nextScene,
      { scale: 0.82, z: -220, y: 60, rotationX: 8, filter: 'blur(10px)', autoAlpha: 0 },
      {
        scale: 1.0,
        z: 0,
        y: 0,
        rotationX: 0,
        filter: 'blur(0px)',
        autoAlpha: 1,
        duration: transitionDur,
        ease: 'power1.inOut',
      },
      transitionStart
    );

    if (nextE.badge) {
      tl.fromTo(
        nextE.badge,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: transitionDur * 0.5, ease: 'power2.out' },
        transitionStart + transitionDur * 0.15
      );
    }
    if (nextE.letters.length) {
      tl.fromTo(
        nextE.letters,
        { y: 35, rotation: 8, opacity: 0 },
        {
          y: 0,
          rotation: 0,
          opacity: 1,
          stagger: { amount: transitionDur * 0.4, from: 'start' },
          ease: 'power2.out',
        },
        transitionStart + transitionDur * 0.2
      );
    }
    if (nextE.desc) {
      tl.fromTo(
        nextE.desc,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: transitionDur * 0.5, ease: 'power2.out' },
        transitionStart + transitionDur * 0.25
      );
    }
    if (nextE.list.length) {
      tl.fromTo(
        nextE.list,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.012, duration: transitionDur * 0.4 },
        transitionStart + transitionDur * 0.3
      );
    }
    if (nextE.drawback) {
      tl.fromTo(
        nextE.drawback,
        { scale: 0.92, y: 15, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: transitionDur * 0.5, ease: 'back.out(1.4)' },
        transitionStart + transitionDur * 0.35
      );
    }
    if (nextE.pills.length) {
      tl.fromTo(
        nextE.pills,
        { y: 15, scale: 0.85, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, stagger: 0.012, duration: transitionDur * 0.4, ease: 'back.out(1.3)' },
        transitionStart + transitionDur * 0.4
      );
    }

    /* ── Image: skip bouquet (i === N-2) — handled via onSnapComplete independently ── */
    if (nextE.image && i !== N - 2) {
      tl.fromTo(
        nextE.image,
        { scale: 0.75, z: -150, opacity: 0, rotation: 6 },
        { scale: 1, z: 0, opacity: 1, rotation: 0, duration: transitionDur * 0.9, ease: 'power2.out' },
        transitionStart + transitionDur * 0.15
      );
    }
  }

  if (calloutRef) {
    const lastInStart = (N - 2) / (N - 1) + 0.05;
    tl.fromTo(
      calloutRef,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.10, ease: 'power2.out' },
      lastInStart
    );
  }

  const cleanupFn = () => {
    tl.scrollTrigger?.kill();
    tl.kill();
    if (bouquetTl) { bouquetTl.kill(); bouquetTl = null; }
    if (sectionRef) sectionRef._cleanupPreviousSequence = null;
  };

  sectionRef._cleanupPreviousSequence = cleanupFn;
  return cleanupFn;
}
