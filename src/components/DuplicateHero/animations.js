/* ═══════════════════════════════════════════════════
   animations.js — Duplicate Hero Animations
   GSAP timelines, ScrollTrigger, parallax, particles
   ═══════════════════════════════════════════════════ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ── Page Entrance Timeline ────────────────────── */
export function createEntranceTimeline(refs) {
  const {
    heroCard,
    navbar,
    titleLetters,
    bouquet,
    description,
    ctaButtons,
    flowers,
  } = refs;

  const tl = gsap.timeline({
    defaults: { ease: 'power4.out' },
  });

  // 1. Camera zoom — whole card
  tl.fromTo(
    heroCard,
    { scale: 1.05, opacity: 0 },
    { scale: 1, opacity: 1, duration: 2, ease: 'power4.out' },
    0
  );

  // 2. Navbar slides from top
  tl.fromTo(
    navbar,
    { y: -40, opacity: 0 },
    { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
    0.3
  );

  // 3. Title — split letter animation with 3D rotateX
  if (titleLetters && titleLetters.length > 0) {
    tl.fromTo(
      titleLetters,
      { opacity: 0, y: 40, rotateX: 40 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1.2,
        stagger: 0.04,
        ease: 'power3.out',
      },
      0.5
    );
  }

  // 4. Bouquet — scale + rotate entrance
  tl.fromTo(
    bouquet,
    { scale: 0.85, rotate: -3, opacity: 0 },
    { scale: 1, rotate: 0, opacity: 1, duration: 1.8, ease: 'power4.out' },
    0.4
  );

  // 5. Description text
  tl.fromTo(
    description,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
    1.2
  );

  // 6. CTA Buttons
  if (ctaButtons && ctaButtons.length > 0) {
    tl.fromTo(
      ctaButtons,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' },
      1.3
    );
  }

  // 7. Floating flowers
  if (flowers && flowers.length > 0) {
    tl.fromTo(
      flowers,
      { opacity: 0, scale: 0, rotate: -20 },
      {
        opacity: 1,
        scale: 1,
        rotate: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'back.out(1.7)',
      },
      1.5
    );
  }

  // 8. Geometric Right Frame
  if (refs.rightFrame) {
    tl.fromTo(
      refs.rightFrame,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' },
      0.6
    );
  }

  return tl;
}

/* ── Bouquet Perpetual Float ───────────────────── */
export function createBouquetFloat(bouquet) {
  const tl = gsap.timeline({ repeat: -1, yoyo: true });

  tl.to(bouquet, {
    y: -10,
    duration: 2.5,
    ease: 'sine.inOut',
  });

  // Slow rotation
  gsap.to(bouquet, {
    rotateZ: 1,
    duration: 4,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  });

  return tl;
}

/* ── Scroll Cinematic Exit ─────────────────────── */
export function createScrollAnimations(refs) {
  const { heroCard, bouquet, skyBack, skyMid, skyFront, titleContainer, navbar } = refs;

  // Step 1: Hero card scale 1 -> 0.94 (preserves 32px curved layout)
  if (heroCard) {
    gsap.fromTo(
      heroCard,
      { scale: 1, borderRadius: '32px' },
      {
        scale: 0.94,
        borderRadius: '40px',
        ease: 'none',
        scrollTrigger: {
          trigger: heroCard,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  }

  // Step 2: Hero image smooth scroll (from opacity 1, y 0 -> opacity 0.85, y 60)
  if (bouquet) {
    gsap.fromTo(
      bouquet,
      { y: 0, scale: 1, opacity: 1 },
      {
        y: 60,
        scale: 0.95,
        opacity: 0.85,
        ease: 'none',
        scrollTrigger: {
          trigger: heroCard,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  }

  // Step 3: Title parallax + fade upward (from opacity 1 -> opacity 0)
  if (titleContainer) {
    gsap.fromTo(
      titleContainer,
      { y: 0, opacity: 1 },
      {
        y: -80,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroCard,
          start: 'top top',
          end: '50% top',
          scrub: true,
        },
      }
    );
  }

  // Clouds parallax
  if (skyBack) {
    gsap.to(skyBack, {
      y: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: heroCard,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  if (skyMid) {
    gsap.to(skyMid, {
      y: 50,
      ease: 'none',
      scrollTrigger: {
        trigger: heroCard,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  if (skyFront) {
    gsap.to(skyFront, {
      y: 70,
      ease: 'none',
      scrollTrigger: {
        trigger: heroCard,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  // Step 4: Navbar blur & fade out on scroll (from opacity 1, y 0 -> opacity 0, y -30)
  if (navbar) {
    gsap.fromTo(
      navbar,
      { filter: 'blur(0px)', opacity: 1, y: 0 },
      {
        filter: 'blur(16px)',
        opacity: 0,
        y: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: heroCard,
          start: 'top top',
          end: '50% top',
          scrub: true,
        },
      }
    );
  }
}

/* ── 3D Perspective Parallax (mouse) ───────────── */
export function create3DParallax(heroCard, layers) {
  const handleMouseMove = (e) => {
    if (!heroCard) return;
    const rect = heroCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    layers.forEach(({ el, rotateXFactor, rotateYFactor, translateZFactor }) => {
      if (!el) return;
      gsap.to(el, {
        rotateX: -y * (rotateXFactor || 4),
        rotateY: x * (rotateYFactor || 6),
        z: translateZFactor || 20,
        duration: 0.6,
        ease: 'power2.out',
        transformPerspective: 1200,
      });
    });
  };

  const handleMouseLeave = () => {
    layers.forEach(({ el }) => {
      if (!el) return;
      gsap.to(el, {
        rotateX: 0,
        rotateY: 0,
        z: 0,
        duration: 0.8,
        ease: 'power2.out',
      });
    });
  };

  if (heroCard) {
    heroCard.addEventListener('mousemove', handleMouseMove);
    heroCard.addEventListener('mouseleave', handleMouseLeave);
  }

  return () => {
    if (heroCard) {
      heroCard.removeEventListener('mousemove', handleMouseMove);
      heroCard.removeEventListener('mouseleave', handleMouseLeave);
    }
  };
}

/* ── Magnetic Button Effect ────────────────────── */
export function createMagneticEffect(el, strength = 8) {
  if (!el) return () => {};

  const handleMouseMove = (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(el, {
      x: x * (strength / 20),
      y: y * (strength / 20),
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.3)',
    });
  };

  el.addEventListener('mousemove', handleMouseMove);
  el.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    el.removeEventListener('mousemove', handleMouseMove);
    el.removeEventListener('mouseleave', handleMouseLeave);
  };
}

/* ── Cursor Follower Glow ──────────────────────── */
export function createCursorGlow(outer, inner) {
  if (!outer || !inner) return () => {};

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  const handleMouseMove = (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Inner dot follows instantly
    gsap.set(inner, { x: mouseX, y: mouseY });
  };

  // Outer ring follows with lag
  const ticker = () => {
    gsap.to(outer, {
      x: mouseX,
      y: mouseY,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  window.addEventListener('mousemove', handleMouseMove);
  gsap.ticker.add(ticker);

  return () => {
    window.removeEventListener('mousemove', handleMouseMove);
    gsap.ticker.remove(ticker);
  };
}

/* ── Button Ripple ─────────────────────────────── */
export function createRipple(event, button) {
  const circle = document.createElement('span');
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;

  const rect = button.getBoundingClientRect();
  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - rect.left - radius}px`;
  circle.style.top = `${event.clientY - rect.top - radius}px`;
  circle.classList.add('btn-ripple');

  // Remove existing ripples
  const ripple = button.querySelector('.btn-ripple');
  if (ripple) ripple.remove();

  button.appendChild(circle);

  setTimeout(() => {
    circle.remove();
  }, 600);
}
