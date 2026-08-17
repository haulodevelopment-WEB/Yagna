/* ═══════════════════════════════════════════════════
   Faq.jsx — Section 7 FAQs
   CURVED ARC CAROUSEL — Multiple cards visible on a concave path
   - Cards follow an invisible horizontal parabolic arc
   - Center card at focal peak, edge cards recede along curve
   - Continuous infinite loop with drag/swipe
   - GSAP entrance animations preserved
   ═══════════════════════════════════════════════════ */

import { useState, useRef, useEffect, useCallback } from 'react';
import styles from './Faq.module.css';
import { createFaqAnimations } from './faqAnimations';

/* ── FAQ Data Items ──────────────────────────────── */
const FAQ_ITEMS = [
  {
    id: 1,
    tag: 'Beneficiaries',
    category: 'lavender',
    image: '/assets/beneficiaries-faq.png',
    bgColor: '#F4F2EC',
    question: 'Who can benefit from Yagna?',
    answer:
      'Yagna is designed for expectant mothers, new parents, partners, and families seeking expert, compassionate guidance through pregnancy, childbirth, lactation, newborn care, and early parenting.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    id: 2,
    tag: 'Services',
    category: 'peach',
    image: '/assets/servies-faq.png',
    bgColor: '#ECEFE6',
    question: 'What services does Yagna offer?',
    answer:
      'We offer comprehensive prenatal & childbirth preparation classes, 1-on-1 lactation consultations, husband & partner workshops, newborn care guidance, and post-partum recovery & wellness circles.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    id: 3,
    tag: '1-on-1 & Groups',
    category: 'mint',
    image: '/assets/1 on 1 - group - faq.png',
    bgColor: '#F5EFE6',
    question: 'Are the sessions one-on-one or group sessions?',
    answer:
      'We provide both private 1-on-1 personalized consultations tailored to your specific needs and small intimate group workshops for peer learning and community support.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.78-8.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    id: 4,
    tag: 'Online Consultations',
    category: 'lavender',
    image: '/assets/OnlineConsultation-faq.png',
    bgColor: '#E9ECEF',
    question: 'Do you offer online consultations?',
    answer:
      'Yes! All our consultations, classes, and follow-ups are available online via seamless video calls, as well as in-person home visits depending on your location.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
  },
  {
    id: 5,
    tag: '100% Privacy',
    category: 'peach',
    image: '/assets/privacy-faq.png',
    bgColor: '#F6F0ED',
    question: 'Is my information safe and private?',
    answer:
      'Absolutely. Your health details, medical history, and personal discussions are kept strictly confidential under high-standard privacy guidelines.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 6,
    tag: 'Easy Booking',
    category: 'mint',
    image: '/assets/Easy Booking- Faq.png',
    bgColor: '#EEF2F5',
    question: 'How do I book a session?',
    answer:
      'Booking is simple! You can click the "Book Consultation" or "Contact Us" button on our website, choose your preferred slot, or reach out directly to our team.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
        <line x1="12" y1="6" x2="12" y2="18" />
      </svg>
    ),
  },
];

const TOTAL = FAQ_ITEMS.length;

/* ── Minimal Red Tulip Flower SVG Motifs (~10% Card Space in Bottom-Right Corner) ── */
function renderAbstractRedGraphic(id) {
  switch (id) {
    case 1:
      return (
        <svg viewBox="0 0 335 470" className={styles.cardRedAbstractSvg} preserveAspectRatio="none">
          <g transform="translate(260, 370) scale(0.75)">
            <path d="M 0,20 Q -8,55 12,85" stroke="#E52E40" strokeWidth="2.8" fill="none" strokeLinecap="round" opacity="0.9" />
            <path d="M 5,60 Q -18,35 -15,10 Q -5,35 5,60 Z" fill="#E52E40" opacity="0.25" stroke="#E52E40" strokeWidth="1.8" />
            <path d="M 0,-38 C -18,-18 -14,10 0,20 C 14,10 18,-18 0,-38 Z" fill="#E52E40" opacity="0.35" stroke="#E52E40" strokeWidth="2.2" />
            <path d="M -4,-30 C -22,-10 -18,12 -4,18 C -12,0 -12,-16 -4,-30 Z" fill="#FF3B65" opacity="0.85" />
            <path d="M 4,-30 C 22,-10 18,12 4,18 C 12,0 12,-16 4,-30 Z" fill="#FF3B65" opacity="0.85" />
            <path d="M 0,-38 C -10,-22 0,0 0,20 C 0,0 10,-22 0,-38 Z" stroke="#FF5277" strokeWidth="2" fill="none" opacity="0.95" />
          </g>
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 335 470" className={styles.cardRedAbstractSvg} preserveAspectRatio="none">
          <g transform="translate(250, 365) scale(0.7)">
            <path d="M 0,20 Q -10,55 10,85" stroke="#E52E40" strokeWidth="2.8" fill="none" strokeLinecap="round" opacity="0.9" />
            <path d="M 0,-38 C -18,-18 -14,10 0,20 C 14,10 18,-18 0,-38 Z" fill="#E52E40" opacity="0.35" stroke="#E52E40" strokeWidth="2" />
            <path d="M -4,-30 C -22,-10 -18,12 -4,18 C -12,0 -12,-16 -4,-30 Z" fill="#FF3B65" opacity="0.85" />
            <path d="M 4,-30 C 22,-10 18,12 4,18 C 12,0 12,-16 4,-30 Z" fill="#FF3B65" opacity="0.85" />
            <path d="M 28,35 Q 18,55 8,75" stroke="#E52E40" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8" />
            <g transform="translate(28, 35) scale(0.65)">
              <path d="M 0,-35 C -15,-15 -12,8 0,16 C 12,8 15,-15 0,-35 Z" fill="#FF5277" opacity="0.85" stroke="#E52E40" strokeWidth="2" />
            </g>
          </g>
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 335 470" className={styles.cardRedAbstractSvg} preserveAspectRatio="none">
          <g transform="translate(255, 370) scale(0.68)">
            <path d="M 0,15 Q -5,50 15,85" stroke="#E52E40" strokeWidth="2.8" fill="none" opacity="0.9" />
            <path d="M 0,-35 C -16,-16 -12,8 0,18 C 12,8 16,-16 0,-35 Z" fill="#E52E40" opacity="0.35" stroke="#E52E40" strokeWidth="2" />
            <path d="M -4,-28 C -20,-10 -16,10 -4,16 Z" fill="#FF3B65" opacity="0.85" />
            <path d="M 4,-28 C 20,-10 16,10 4,16 Z" fill="#FF3B65" opacity="0.85" />
            <g transform="translate(-24, 20) rotate(-18) scale(0.75)">
              <path d="M 0,-35 C -16,-16 -12,8 0,18 C 12,8 16,-16 0,-35 Z" fill="#FF5277" opacity="0.85" stroke="#E52E40" strokeWidth="2" />
            </g>
            <g transform="translate(24, 25) rotate(18) scale(0.7)">
              <path d="M 0,-35 C -16,-16 -12,8 0,18 C 12,8 16,-16 0,-35 Z" fill="#FF3B65" opacity="0.85" stroke="#E52E40" strokeWidth="2" />
            </g>
          </g>
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 335 470" className={styles.cardRedAbstractSvg} preserveAspectRatio="none">
          <g transform="translate(260, 365) rotate(12) scale(0.72)">
            <path d="M 0,20 Q 15,55 0,85" stroke="#E52E40" strokeWidth="2.8" fill="none" strokeLinecap="round" opacity="0.9" />
            <path d="M -10,65 Q 15,40 18,15 Q 2,40 -10,65 Z" fill="#E52E40" opacity="0.3" stroke="#E52E40" strokeWidth="1.8" />
            <path d="M 0,-38 C -18,-18 -14,10 0,20 C 14,10 18,-18 0,-38 Z" fill="#E52E40" opacity="0.35" stroke="#E52E40" strokeWidth="2.2" />
            <path d="M -4,-30 C -22,-10 -18,12 -4,18 C -12,0 -12,-16 -4,-30 Z" fill="#FF3B65" opacity="0.85" />
            <path d="M 4,-30 C 22,-10 18,12 4,18 C 12,0 12,-16 4,-30 Z" fill="#FF3B65" opacity="0.85" />
          </g>
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 335 470" className={styles.cardRedAbstractSvg} preserveAspectRatio="none">
          <g transform="translate(255, 370) scale(0.72)">
            <path d="M 0,20 Q 0,55 0,85" stroke="#E52E40" strokeWidth="2.8" fill="none" strokeLinecap="round" opacity="0.9" />
            <path d="M 0,70 Q -22,45 -18,20 Q -5,45 0,70 Z" fill="#E52E40" opacity="0.3" stroke="#E52E40" strokeWidth="1.6" />
            <path d="M 0,70 Q 22,45 18,20 Q 5,45 0,70 Z" fill="#E52E40" opacity="0.3" stroke="#E52E40" strokeWidth="1.6" />
            <path d="M 0,-38 C -18,-18 -14,10 0,20 C 14,10 18,-18 0,-38 Z" fill="#E52E40" opacity="0.35" stroke="#E52E40" strokeWidth="2.2" />
            <path d="M -4,-30 C -22,-10 -18,12 -4,18 C -12,0 -12,-16 -4,-30 Z" fill="#FF3B65" opacity="0.85" />
            <path d="M 4,-30 C 22,-10 18,12 4,18 C 12,0 12,-16 4,-30 Z" fill="#FF3B65" opacity="0.85" />
          </g>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 335 470" className={styles.cardRedAbstractSvg} preserveAspectRatio="none">
          <g transform="translate(260, 370) scale(0.72)">
            <path d="M 0,20 Q -8,55 12,85" stroke="#E52E40" strokeWidth="2.8" fill="none" strokeLinecap="round" opacity="0.9" />
            <path d="M 5,60 Q -18,35 -15,10 Q -5,35 5,60 Z" fill="#E52E40" opacity="0.25" stroke="#E52E40" strokeWidth="1.8" />
            <path d="M 0,-38 C -18,-18 -14,10 0,20 C 14,10 18,-18 0,-38 Z" fill="#E52E40" opacity="0.35" stroke="#E52E40" strokeWidth="2.2" />
            <path d="M -4,-30 C -22,-10 -18,12 -4,18 C -12,0 -12,-16 -4,-30 Z" fill="#FF3B65" opacity="0.85" />
            <path d="M 4,-30 C 22,-10 18,12 4,18 C 12,0 12,-16 4,-30 Z" fill="#FF3B65" opacity="0.85" />
          </g>
        </svg>
      );
  }
}

/* ── Curved Arc Carousel Configuration ─────────── */
const AUTO_SPEED = 0.0025; // slots per frame (ultra-smooth gentle scrolling speed)

export default function Faq({ onContactClick }) {
  const [selectedFaq, setSelectedFaq] = useState(null);

  /* ── Refs: GSAP entrance animation ── */
  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const stageRef = useRef(null);

  /* ── Refs: Curved Arc Carousel ── */
  const viewportRef = useRef(null);
  const cardEls = useRef([]);
  const progress = useRef(0);        // continuous float: active carousel rotation
  const targetProgress = useRef(0);  // target float for smooth LERP physics
  const configRef = useRef(null);     // cached responsive config

  /* ── Refs: Interaction state ── */
  const isDragging = useRef(false);
  const isDecaying = useRef(false);
  const isHovering = useRef(false);
  const hasDragged = useRef(false);
  const dragStartX = useRef(0);
  const dragStartProgress = useRef(0);
  const lastPointerX = useRef(0);
  const lastPointerTime = useRef(0);
  const velocityX = useRef(0);

  /* ═══════════════════════════════════════════════
     ARC POSITIONING ENGINE
     Each card's x, y, scale, rotation, opacity
     computed from its normalized slot on a parabolic arc
     ═══════════════════════════════════════════════ */

  /** Compute and cache responsive carousel config */
  const updateConfig = useCallback(() => {
    const vw = window.innerWidth;
    let cardW, gap, arcDepth, scaleDrop, rotFactor, opacityDrop;

    if (vw <= 480) {
      /* Mobile: show 1 center + 2 partial edge cards */
      cardW = Math.round(vw * 0.7);
      gap = 10;
    } else if (vw <= 768) {
      /* Tablet: show ~3 cards + partial */
      cardW = 220;
      gap = 14;
    } else {
      /* Desktop: 335px card width + 20px reduced gap */
      cardW = 335;
      gap = 20;
    }

    configRef.current = {
      cardW,
      spacing: cardW + gap,
    };
  }, []);

  /** Position all cards on the curved arc from current progress */
  const positionCards = useCallback(() => {
    const cfg = configRef.current;
    if (!cfg) return;

    const p = progress.current;

    cardEls.current.forEach((el, i) => {
      if (!el) return;

      /* Compute modular slot: wraps to [-TOTAL/2, TOTAL/2) */
      let slot = i - p;
      slot = ((slot % TOTAL) + TOTAL) % TOTAL;
      if (slot > TOTAL / 2) slot -= TOTAL;

      /* ── ONE SEAMLESS CONTINUOUS CONVEYOR BAND (ZERO OVERLAP) ── */
      const x = slot * cfg.spacing;
      const absSlot = Math.abs(slot);

      const y = 0;
      const z3d = 0;
      const scale = 1;
      const rotY = 0;

      /* 100% Solid Opacity inside viewport — NO FADE IN / FADE OUT */
      const opacity = absSlot > 2.4 ? 0 : 1;

      el.style.transform =
        `translate3d(${x.toFixed(1)}px, 0px, ${z3d.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity;
    });
  }, []);

  /* ═══════════════════════════════════════════════
     ANIMATION LOOP — runs continuously at 60fps
     Auto-rotates when not dragging/decaying/hovering
     ═══════════════════════════════════════════════ */
  useEffect(() => {
    updateConfig();
    positionCards();

    let frameId;
    const tick = () => {
      /* Auto-rotation: gently advance target progress when idle */
      if (!isDragging.current && !isDecaying.current && !isHovering.current) {
        targetProgress.current += AUTO_SPEED;
      }

      /* LERP DAMPED SMOOTH PHYSICS — eliminates stuttering & z-index glitches */
      progress.current += (targetProgress.current - progress.current) * 0.22;
      positionCards();
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    /* Recompute on resize */
    const onResize = () => {
      updateConfig();
      positionCards();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
    };
  }, [updateConfig, positionCards]);

  /* ── Wheel / Trackpad Scroll Handler ── */
  const onWheel = useCallback((e) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) > 0.5) {
      const cfg = configRef.current;
      if (cfg) {
        targetProgress.current += (delta / cfg.spacing) * 1.25;
      }
    }
  }, []);

  /* ═══════════════════════════════════════════════
     DRAG / SWIPE HANDLERS
     Convert horizontal pixel drag → progress change
     ═══════════════════════════════════════════════ */
  const onPointerDown = useCallback((e) => {
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    isDragging.current = true;
    isDecaying.current = false;
    hasDragged.current = false;
    dragStartX.current = clientX;
    dragStartProgress.current = targetProgress.current;
    lastPointerX.current = clientX;
    lastPointerTime.current = performance.now();
    velocityX.current = 0;
  }, []);

  const onPointerMove = useCallback((e) => {
    if (!isDragging.current) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const delta = clientX - dragStartX.current;
    if (Math.abs(delta) > 5) hasDragged.current = true;

    const cfg = configRef.current;
    if (cfg) {
      targetProgress.current = dragStartProgress.current - delta / cfg.spacing;
    }

    /* Track velocity for momentum on release */
    const now = performance.now();
    const dt = now - lastPointerTime.current;
    if (dt > 0) {
      velocityX.current = (clientX - lastPointerX.current) / dt;
    }
    lastPointerX.current = clientX;
    lastPointerTime.current = now;
  }, []);

  const onPointerUp = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;

    /* ── Momentum decay: physical feeling ── */
    const vx = velocityX.current; // px/ms
    if (Math.abs(vx) > 0.08) {
      const cfg = configRef.current;
      if (!cfg) return;

      const momentumSlots = -vx * 1600 / cfg.spacing;
      const startProgress = targetProgress.current;
      const startTime = performance.now();
      const duration = Math.min(1800, Math.max(600, Math.abs(momentumSlots) * 800));

      isDecaying.current = true;

      const decay = () => {
        if (isDragging.current) {
          isDecaying.current = false;
          return;
        }
        const elapsed = performance.now() - startTime;
        const t = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
        targetProgress.current = startProgress + momentumSlots * eased;

        if (t < 1) {
          requestAnimationFrame(decay);
        } else {
          isDecaying.current = false;
        }
      };
      requestAnimationFrame(decay);
    }
  }, []);

  /* ── Hover: pause auto-rotation ── */
  const handleMouseEnter = useCallback(() => {
    isHovering.current = true;
  }, []);

  const handleMouseLeave = useCallback(() => {
    isHovering.current = false;
    if (isDragging.current) {
      onPointerUp();
    }
  }, [onPointerUp]);

  /* ── Card click (prevent click after drag) ── */
  const handleCardClick = useCallback((item) => {
    if (hasDragged.current) return;
    setSelectedFaq(item);
  }, []);

  /* ═══════════════════════════════════════════════
     GSAP ENTRANCE ANIMATIONS (unchanged)
     ═══════════════════════════════════════════════ */
  useEffect(() => {
    const timer = setTimeout(() => {
      const cleanup = createFaqAnimations({
        section: sectionRef.current,
        eyebrow: eyebrowRef.current,
        title: titleRef.current,
        subtitle: subtitleRef.current,
        leftCard: stageRef.current,
        rightList: stageRef.current,
        banner: stageRef.current,
      });
      return cleanup;
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  /* ═══════════════════════════════════════════════
     RENDER
     ═══════════════════════════════════════════════ */
  return (
    <section ref={sectionRef} className={styles.faqSection} id="faq">
      {/* ── Section Header (UNCHANGED) ─────────── */}
      <div className={styles.headerWrap}>
        <div ref={eyebrowRef} className={styles.eyebrow} style={{ opacity: 0 }}>
          <div className={styles.eyebrowLine} />
          <span className={styles.eyebrowIcon}>🌸</span>
          <span className={styles.eyebrowText}>FAQS</span>
          <div className={styles.eyebrowLine} />
        </div>

        <h2 ref={titleRef} className={styles.title} style={{ opacity: 0 }}>
          YOUR QUESTIONS,<br />
          <span className={styles.titleHighlight}>OUR ANSWERS</span>
        </h2>

        <p ref={subtitleRef} className={styles.subtitle} style={{ opacity: 0 }}>
          Everything you need to know about Yagna and how we support your motherhood journey.
        </p>

        <div className={styles.dividerWrap}>
          <div className={styles.dividerLine} />
          <span className={styles.dividerHeart}>♡</span>
          <div className={styles.dividerLine} />
        </div>
      </div>

      {/* ── WIDE CURVED WINDOW STAGE ── */}
      <div ref={stageRef} className={styles.curvedWindowStage} style={{ opacity: 0 }}>
        {/* Top Concave Arch SVG Cutout */}
        <div className={styles.topCurveSvgWrap}>
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className={styles.curveSvg}>
            <path d="M0,0 L1440,0 L1440,40 Q720,165 0,40 Z" fill="#FFFFFF" />
          </svg>
        </div>

        {/* ── CURVED ARC CAROUSEL ── */}
        <div
          ref={viewportRef}
          className={styles.arcViewport}
          onMouseDown={onPointerDown}
          onMouseMove={onPointerMove}
          onMouseUp={onPointerUp}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={onPointerDown}
          onTouchMove={onPointerMove}
          onTouchEnd={onPointerUp}
          onWheel={onWheel}
        >
          {FAQ_ITEMS.map((item, idx) => (
            <div
              key={`arc-card-${item.id}`}
              ref={(el) => { cardEls.current[idx] = el; }}
              className={styles.faqCard}
              onClick={() => handleCardClick(item)}
            >
              {/* Soft Gradient Overlay for Readability */}
              <div className={styles.cardGradientOverlay} />

              {/* Top Integrated Question Text Overlay */}
              <div className={styles.cardQuestionWrap}>
                <h3 className={styles.cardQuestionText}>{item.question}</h3>
              </div>

              {/* Center Integrated Answer Paragraph Overlay (3-4 lines) */}
              <div className={styles.cardAnswerWrap}>
                <p className={styles.cardAnswerText}>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Convex Arch SVG Cutout */}
        <div className={styles.bottomCurveSvgWrap}>
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className={styles.curveSvg}>
            <path d="M0,200 L1440,200 L1440,160 Q720,35 0,160 Z" fill="#FFFFFF" />
          </svg>
        </div>

        {/* ── BOTTOM BAR ROW (UNCHANGED) ── */}
        <div className={styles.bottomBarRow}>
          {/* Left Column: Avatar Stack + 10K+ Reviews */}
          <div className={styles.avatarStackCol}>
            <div className={styles.avatarGroup}>
              <img src="/assets/testimonial-rohit.png" alt="Avatar" className={styles.avatarImg} />
              <img src="/assets/testimonial-megha.png" alt="Avatar" className={styles.avatarImg} />
              <img src="/assets/founder.png" alt="Avatar" className={styles.avatarImg} />
            </div>
            <div className={styles.avatarTextWrap}>
              <span className={styles.avatarTitle}>10K+ Reviews</span>
              <span className={styles.avatarSub}>Customers are satisfied</span>
            </div>
          </div>

          {/* Center Column: Explore More Button */}
          <button className={styles.exploreMoreBtn} onClick={() => setSelectedFaq(FAQ_ITEMS[0])}>
            <span className={styles.exploreMoreText}>Explore More</span>
            <div className={styles.exploreMoreCircle}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </button>

          {/* Right Column: Spinning Circular Badge Stamp */}
          <div className={styles.spinningBadgeWrap}>
            <svg viewBox="0 0 100 100" width="90" height="90" className={styles.spinningSvg}>
              <path
                id="circlePathFaq"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                fill="none"
              />
              <text fontSize="8.6" fontWeight="750" fill="#6B46C1" letterSpacing="1.3">
                <textPath href="#circlePathFaq">
                  EXPERT MATERNITY &amp; PARENTING CARE • YAGNA •
                </textPath>
              </text>
            </svg>
            <div className={styles.badgeCenterDot}>🌸</div>
          </div>
        </div>
      </div>

      {/* ── Interactive Answer Modal Overlay (UNCHANGED) ── */}
      {selectedFaq && (
        <div className={styles.modalBackdrop} onClick={() => setSelectedFaq(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalCloseBtn} onClick={() => setSelectedFaq(null)}>
              ✕
            </button>

            <div className={styles.modalHeaderRow}>
              <div className={`${styles.badgePill} ${styles[`badge_${selectedFaq.category}`]}`}>
                <span className={styles.badgeIcon}>{selectedFaq.icon}</span>
                <span className={styles.badgeText}>{selectedFaq.tag}</span>
              </div>
            </div>

            <h3 className={styles.modalQuestion}>{selectedFaq.question}</h3>

            <p className={styles.modalAnswer}>{selectedFaq.answer}</p>

            <div className={styles.modalFooter}>
              <button
                className={styles.modalCtaBtn}
                onClick={() => {
                  setSelectedFaq(null);
                  if (onContactClick) onContactClick();
                }}
              >
                <span>Book Consultation</span>
                <span className={styles.ctaArrow}>→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
