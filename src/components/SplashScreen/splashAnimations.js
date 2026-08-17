/* ═══════════════════════════════════════════════════
   splashAnimations.js
   YAGNA Premium Cinematic Splash Screen Timeline with Ultra-Smooth FLIP Morph
   Animates flower emblem emergence -> typography reveal ->
   Silk-smooth FLIP flight to Hero Navbar center logo with seamless crossfade
   ═══════════════════════════════════════════════════ */

import gsap from 'gsap';

export function createSplashTimeline({
  overlay,
  lockup,
  logo,
  logoGlow,
  wordmarkImg,
  tagline,
  flowerLeft,
  flowerRight,
  track,
  progressBar,
  loadingText,
  bloom,
  onComplete,
}) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    onComplete: () => {
      if (onComplete) onComplete();
    },
  });

  if (prefersReducedMotion) {
    tl.to(overlay, { opacity: 0, duration: 0.5, delay: 1.0 });
    return tl;
  }

  // ── PHASE 1: Set Initial Blurred States ──────────
  gsap.set(logo, { opacity: 0, scale: 0.94, filter: 'blur(14px)', y: 8, x: 0 });
  gsap.set(logoGlow, { opacity: 0, scale: 0.8 });
  gsap.set(wordmarkImg, { opacity: 0, filter: 'blur(16px)', y: 12, scale: 0.96 });
  gsap.set(tagline, { opacity: 0, filter: 'blur(10px)', y: 8 });
  gsap.set([flowerLeft, flowerRight], { opacity: 0, scale: 0.5 });
  gsap.set(track, { opacity: 0, y: 6 });
  gsap.set(progressBar, { width: '0%' });
  gsap.set(loadingText, { opacity: 0, filter: 'blur(8px)', y: 6 });
  gsap.set(bloom, { opacity: 0, scale: 0.6 });

  // ── PHASE 2: Logo Emergence (0.1s - 0.55s) ─────────
  tl.to(
    logo,
    {
      duration: 0.45,
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      y: 0,
      ease: 'expo.out',
    },
    0.1
  ).to(
    logoGlow,
    {
      duration: 0.4,
      opacity: 0.4,
      scale: 1.1,
      ease: 'sine.out',
      yoyo: true,
      repeat: 1,
    },
    0.15
  )

  // ── PHASE 3: YAGNA Typography Asset Reveal (0.25s - 0.65s) ──────
  .to(
    wordmarkImg,
    {
      duration: 0.45,
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      scale: 1,
      ease: 'power3.out',
    },
    0.25
  )

  // ── PHASE 4: Tagline & Flowers (0.5s - 0.8s) ───────
  .to(
    tagline,
    {
      duration: 0.35,
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      ease: 'power3.out',
    },
    0.5
  )
  .to(
    [flowerLeft, flowerRight],
    {
      duration: 0.25,
      opacity: 1,
      scale: 1,
      stagger: 0.05,
      ease: 'back.out(1.5)',
    },
    0.6
  )

  // ── PHASE 5: Loading Bar & Subtext (0.65s - 1.4s) ──
  .to(
    track,
    {
      duration: 0.25,
      opacity: 1,
      y: 0,
    },
    0.65
  )
  .to(
    loadingText,
    {
      duration: 0.25,
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
    },
    0.7
  )
  .to(
    progressBar,
    {
      duration: 0.75,
      width: '100%',
      ease: 'power1.inOut',
    },
    0.75
  )

  // ── PHASE 6: Brief Hold before Flight (0.15s) ─────
  .to({}, { duration: 0.15 })

  // ── PHASE 7: Silk-Smooth FLIP Flight to Navbar Center Logo ─
  .add(() => {
    const targetLogo = document.querySelector('img[alt="Yagna Center Logo"]');
    if (logo && targetLogo) {
      const logoRect = logo.getBoundingClientRect();
      const targetRect = targetLogo.getBoundingClientRect();

      if (targetRect.width > 0 && targetRect.height > 0) {
        const deltaX = (targetRect.left + targetRect.width / 2) - (logoRect.left + logoRect.width / 2);
        const deltaY = (targetRect.top + targetRect.height / 2) - (logoRect.top + logoRect.height / 2);
        const targetScale = targetRect.width / logoRect.width;

        // Prepare target logo for smooth crossfade
        gsap.set(targetLogo, { opacity: 0 });

        // Ultra-smooth cubic flight to navbar center logo
        gsap.to(logo, {
          x: deltaX,
          y: deltaY,
          scale: targetScale,
          duration: 0.95,
          ease: 'power3.inOut',
        });

        // Seamless 0.35s crossfade dissolve at destination
        gsap.to(logo, {
          opacity: 0,
          duration: 0.35,
          delay: 0.65,
          ease: 'power2.inOut',
        });

        gsap.to(targetLogo, {
          opacity: 1,
          duration: 0.35,
          delay: 0.65,
          ease: 'power2.inOut',
        });
      }
    }
  })

  // Fade out subtext, loading bar, tagline and wordmark typography
  .to(loadingText, {
    duration: 0.3,
    opacity: 0,
    y: -6,
    ease: 'power2.in',
  })
  .to(
    track,
    {
      duration: 0.3,
      opacity: 0,
      scaleX: 0.9,
      ease: 'power2.in',
    },
    '<'
  )
  .to(
    [tagline, wordmarkImg],
    {
      duration: 0.4,
      opacity: 0,
      y: 8,
      ease: 'power2.inOut',
    },
    '<0.05'
  )
  .to(
    bloom,
    {
      duration: 0.6,
      opacity: 0.6,
      scale: 1.5,
      ease: 'power2.out',
    },
    '<'
  )
  .to(
    overlay,
    {
      duration: 0.8,
      opacity: 0,
      ease: 'power2.inOut',
    },
    '-=0.3'
  );

  return tl;
}
