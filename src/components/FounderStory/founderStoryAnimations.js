/* ═══════════════════════════════════════════════════
   founderStoryAnimations.js — ONE Master GSAP Timeline
   
   The card appears in ONE scroll step.
   ALL content reveals together with staggered text
   animations — no separate scrolling per element.
   
   Timeline: intro → card + all content → hold → exit
   ═══════════════════════════════════════════════════ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createFounderStoryTimeline(refs) {
  const {
    section,
    sectionEyebrow,
    sectionHeadline,
    card,
    eyebrow,
    headline,
    heart,
    name,
    role,
    cred,
    bio,
    portrait,
    portraitGlow,
  } = refs;

  if (!section || !card) return () => {};

  // Reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    [sectionEyebrow, sectionHeadline, card, eyebrow, headline, heart, name, role, cred, bio, portrait].forEach((el) => {
      if (el) gsap.set(el, { opacity: 1 });
    });
    return () => {};
  }

  // ═══════════════════════════════════════════════
  // INITIAL STATES
  // ═══════════════════════════════════════════════

  gsap.set(sectionEyebrow, { opacity: 0, y: -20, filter: 'blur(6px)' });
  gsap.set(sectionHeadline, { opacity: 0, y: 35, filter: 'blur(8px)' });
  gsap.set(card, { opacity: 0, scale: 0.94, y: 60 });
  gsap.set(eyebrow, { opacity: 0, y: 20, filter: 'blur(6px)' });
  gsap.set(headline, { opacity: 0, y: 40, filter: 'blur(4px)' });
  if (heart) gsap.set(heart, { opacity: 0, scale: 0, rotation: -20 });
  gsap.set(name, { opacity: 0, y: 18, filter: 'blur(3px)' });
  gsap.set(role, { opacity: 0, y: 14, filter: 'blur(3px)' });
  gsap.set(cred, { opacity: 0, y: 12, filter: 'blur(3px)' });
  if (bio) gsap.set(bio, { opacity: 0, y: 18, filter: 'blur(3px)' });
  gsap.set(portrait, { opacity: 0, scale: 1.06, y: 30 });
  if (portraitGlow) gsap.set(portraitGlow, { opacity: 0 });

  // ═══════════════════════════════════════════════
  // ONE MASTER TIMELINE (Short 2-scroll experience: end: +=750, scrub: 0.6)
  // ═══════════════════════════════════════════════

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: '+=750',
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  // ─── SECTION HEADING (0% – 8%) ────────────────
  tl.addLabel('intro', 0);

  tl.to(sectionEyebrow, {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    duration: 0.06,
    ease: 'power2.out',
  }, 'intro');

  tl.to(sectionHeadline, {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    duration: 0.08,
    ease: 'power3.out',
  }, 'intro+=0.02');

  // ─── CARD ENTRANCE (8% – 25%) ─────────────────
  // Card shell + portrait appear together
  tl.addLabel('enter', 0.08);

  tl.to(card, {
    opacity: 1,
    scale: 1,
    y: 0,
    duration: 0.18,
    ease: 'power2.out',
  }, 'enter');

  // Portrait enters with card
  tl.to(portrait, {
    opacity: 1,
    scale: 1,
    y: 0,
    duration: 0.18,
    ease: 'power2.out',
  }, 'enter+=0.02');

  if (portraitGlow) {
    tl.to(portraitGlow, {
      opacity: 0.5,
      duration: 0.14,
      ease: 'power1.out',
    }, 'enter+=0.08');
  }

  // ─── TEXT CASCADE (16% – 35%) ──────────────────
  // ALL text reveals in one scroll step with stagger
  tl.addLabel('text', 0.16);

  // Eyebrow
  tl.to(eyebrow, {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    duration: 0.10,
    ease: 'power2.out',
  }, 'text');

  // Headline
  tl.to(headline, {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    duration: 0.12,
    ease: 'power2.out',
  }, 'text+=0.02');

  // Heart decorative
  if (heart) {
    tl.to(heart, {
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 0.08,
      ease: 'back.out(2.5)',
    }, 'text+=0.06');
  }

  // Name
  tl.to(name, {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    duration: 0.08,
    ease: 'power2.out',
  }, 'text+=0.07');

  // Role
  tl.to(role, {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    duration: 0.08,
    ease: 'power2.out',
  }, 'text+=0.09');

  // Credentials
  tl.to(cred, {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    duration: 0.08,
    ease: 'power2.out',
  }, 'text+=0.11');

  // Bio Description
  if (bio) {
    tl.to(bio, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.10,
      ease: 'power2.out',
    }, 'text+=0.13');
  }

  // ─── HOLD — Card stays fully visible (30% – 85%) ──
  // Long readable stretch — no animation, just holding
  tl.addLabel('hold', 0.30);

  // ─── EXIT (85% – 100%) ────────────────────────
  tl.addLabel('exit', 0.85);

  tl.to(card, {
    scale: 0.98,
    duration: 0.15,
    ease: 'power1.in',
  }, 'exit');

  // ═══════════════════════════════════════════════
  // SUBTLE PORTRAIT BREATHING (non-scroll, ambient)
  // ═══════════════════════════════════════════════

  const portraitBreath = gsap.to(portrait, {
    scale: '+=0.012',
    duration: 9,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    paused: true,
  });

  const breathObserver = ScrollTrigger.create({
    trigger: section,
    start: 'top 50%',
    onEnter: () => portraitBreath.play(),
    onLeaveBack: () => portraitBreath.pause(),
  });

  // ═══════════════════════════════════════════════
  // MOUSE PARALLAX (desktop only)
  // ═══════════════════════════════════════════════

  let rafId = null;
  const isTouchDevice = 'ontouchstart' in window;

  if (!isTouchDevice && section) {
    const handleMouseMove = (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const cx = (e.clientX - rect.left) / rect.width - 0.5;
        const cy = (e.clientY - rect.top) / rect.height - 0.5;

        if (portrait) {
          gsap.to(portrait, {
            x: cx * 7,
            y: cy * 5,
            duration: 0.8,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }
      });
    };

    section.addEventListener('mousemove', handleMouseMove);
    section._founderMouseHandler = handleMouseMove;
  }

  // ═══════════════════════════════════════════════
  // CLEANUP
  // ═══════════════════════════════════════════════

  return () => {
    portraitBreath.kill();
    breathObserver.kill();
    if (tl.scrollTrigger) tl.scrollTrigger.kill();
    tl.kill();

    if (rafId) cancelAnimationFrame(rafId);
    if (section && section._founderMouseHandler) {
      section.removeEventListener('mousemove', section._founderMouseHandler);
      delete section._founderMouseHandler;
    }
  };
}
