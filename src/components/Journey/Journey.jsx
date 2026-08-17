/* ═══════════════════════════════════════════════════
   Journey.jsx — Hanging Memory Cards Section
   Premium baby album with rope, clips, photo cards
   ═══════════════════════════════════════════════════ */

import { useEffect, useRef, useCallback } from 'react';
import styles from './Journey.module.css';
import {
  createCardDropSequence,
  createDepthParallax,
} from './journeyAnimations';
import { IconFlower } from '../common/Icons';

/* ── Milestones Data ───────────────────────────── */
const MILESTONES = [
  {
    id: 1,
    title: 'First Trimester',
    desc: 'Understanding early changes and building a healthy foundation.',
    emoji: '🌷',
    image: '/assets/card1-sec2.png',
    swing: 'swing1',
  },
  {
    id: 2,
    title: 'Second Trimester',
    desc: 'Growing stronger together as your baby develops.',
    emoji: '🤰',
    image: '/assets/card2-sec2.png',
    swing: 'swing2',
  },
  {
    id: 3,
    title: 'Third Trimester',
    desc: 'Preparing for birth and welcoming your little one.',
    emoji: '🫄',
    image: '/assets/card3-sec2.png',
    swing: 'swing3',
  },
  {
    id: 4,
    title: 'Birth & Delivery',
    desc: 'Evidence-based care for a calm, confident birth.',
    emoji: '👶',
    image: '/assets/card4-sec2.png',
    swing: 'swing4',
  },
  {
    id: 5,
    title: 'Postpartum Care',
    desc: 'Healing, recovery and emotional support for new mothers.',
    emoji: '🤱',
    image: '/assets/card5-sec2.png',
    swing: 'swing5',
  },
  {
    id: 6,
    title: 'First Year & Beyond',
    desc: 'Nurturing growth, milestones and joyful parenting.',
    emoji: '🧸',
    image: '/assets/card6-sec2.png',
    swing: 'swing6',
  },
];

const HEADLINE_TEXT = 'YOUR JOURNEY, BEAUTIFULLY GUIDED';

/* ── SVG Icons for Trust Bar ───────────────────── */
const HeartLeafIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      fill="url(#coralGrad1)"
    />
    <path
      d="M12 8v9"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M12 12.5l-2.5-2.5M12 14.5l2.5-2.5"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <defs>
      <linearGradient id="coralGrad1" x1="2" y1="3" x2="22" y2="21.35" gradientUnits="userSpaceOnUse">
        <stop stopColor="#D8B4FE" />
        <stop offset="1" stopColor="#A855F7" />
      </linearGradient>
    </defs>
  </svg>
);

const ShieldCheckIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z"
      fill="url(#coralGrad2)"
    />
    <path
      d="M9 11.5l2.2 2.2 4.3-4.3"
      stroke="#FFFFFF"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <defs>
      <linearGradient id="coralGrad2" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#D8B4FE" />
        <stop offset="1" stopColor="#A855F7" />
      </linearGradient>
    </defs>
  </svg>
);

const UserCareIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v3h20v-3c0-3.33-6.67-5-10-5z"
      fill="url(#coralGrad3)"
    />
    <path
      d="M6 21.5c1.2-1.8 3.6-2.5 6-2.5s4.8.7 6 2.5"
      stroke="#FFFFFF"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.8"
    />
    <defs>
      <linearGradient id="coralGrad3" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#D8B4FE" />
        <stop offset="1" stopColor="#A855F7" />
      </linearGradient>
    </defs>
  </svg>
);

const HeartSupportIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      fill="url(#coralGrad4)"
    />
    <defs>
      <linearGradient id="coralGrad4" x1="2" y1="3" x2="22" y2="21.35" gradientUnits="userSpaceOnUse">
        <stop stopColor="#D8B4FE" />
        <stop offset="1" stopColor="#A855F7" />
      </linearGradient>
    </defs>
  </svg>
);

/* ── Trust Items ───────────────────────────────── */
const TRUST_ITEMS = [
  { icon: <HeartLeafIcon />, label: 'Expert Guidance', sub: 'Trusted by mothers' },
  { icon: <ShieldCheckIcon />, label: 'Evidence Based', sub: 'Backed by science' },
  { icon: <UserCareIcon />, label: 'Personalized Care', sub: 'For every family' },
  { icon: <HeartSupportIcon />, label: 'Heartfelt Support', sub: 'Because we care' },
];

export default function Journey() {
  /* Refs */
  const sectionRef = useRef(null);
  const petalsLayerRef = useRef(null);
  const headerRef = useRef(null);
  const badgeRef = useRef(null);
  const headlineWordsRef = useRef([]);
  const subheadingRef = useRef(null);
  const ropePathRef = useRef(null);
  const ropeAreaRef = useRef(null);
  const cardRefs = useRef([]);
  const trustRef = useRef(null);
  const particlesLayerRef = useRef(null);

  const setWordRef = useCallback((el, idx) => {
    headlineWordsRef.current[idx] = el;
  }, []);

  const setCardRef = useCallback((el, idx) => {
    cardRefs.current[idx] = el;
  }, []);

  /* ── Initialize Animations ────────────────── */
  useEffect(() => {
    const cleanups = [];

    const timer = setTimeout(() => {
      // 1. Card drop sequence
      const cleanupDrop = createCardDropSequence({
        sectionRef: sectionRef.current,
        badgeRef: badgeRef.current,
        headlineWordsRef: headlineWordsRef.current.filter(Boolean),
        subheadingRef: subheadingRef.current,
        ropeRef: ropePathRef.current,
        cardRefs: cardRefs.current.filter(Boolean),
        trustRef: trustRef.current,
      });
      cleanups.push(cleanupDrop);

      // 2. Mouse parallax
      const cleanupParallax = createDepthParallax(sectionRef.current, [
        { el: petalsLayerRef.current, factorX: 25, factorY: 18 },
        { el: ropeAreaRef.current, factorX: 12, factorY: 8 },
        { el: headerRef.current, factorX: 6, factorY: 4 },
        { el: particlesLayerRef.current, factorX: 30, factorY: 22 },
      ]);
      cleanups.push(cleanupParallax);
    }, 150);

    return () => {
      clearTimeout(timer);
      cleanups.forEach((fn) => fn && fn());
    };
  }, []);

  /* Rope path: gentle catenary curve */
  const ropeD = 'M 20,25 Q 130,45 260,30 Q 400,15 540,38 Q 680,55 820,28 Q 960,10 1100,35 Q 1240,52 1380,28';

  return (
    <section ref={sectionRef} className={styles.journeySection} id="journey">
      {/* Golden Sunlight */}
      <div className={styles.sunlightOverlay} />

      {/* Vignette */}
      <div className={styles.vignette} />

      {/* Dust Particles */}
      <div ref={particlesLayerRef} className={styles.particlesLayer}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className={styles.particleDot}
            style={{
              top: `${15 + (i * 13) % 70}%`,
              left: `${5 + (i * 9) % 90}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${6 + (i % 4) * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Section Header */}
      <div ref={headerRef} className={styles.headerContainer}>
        <div ref={badgeRef} className={styles.badge} style={{ opacity: 0 }}>
          <IconFlower size={13} color="#FFA08F" />
          <span>YOUR JOURNEY, OUR CARE</span>
          <IconFlower size={13} color="#FFA08F" />
        </div>

        <h2 className={styles.headline}>
          {HEADLINE_TEXT.split(' ').map((word, i) => (
            <span
              key={i}
              ref={(el) => setWordRef(el, i)}
              className={`${styles.headlineWord} ${word === 'BEAUTIFULLY' ? styles.highlightWord : ''}`}
              style={{ opacity: 0 }}
            >
              {word}
            </span>
          ))}
        </h2>

        <p ref={subheadingRef} className={styles.subheading} style={{ opacity: 0 }}>
          From the first heartbeat to your baby's first smile,{' '}
          <span className={styles.subheadingHighlight}>Yagna</span> walks beside you through
          every precious milestone.
        </p>
      </div>

      {/* Rope + Hanging Cards */}
      <div ref={ropeAreaRef} className={styles.ropeArea}>
        {/* Rope SVG */}
        <svg className={styles.ropeSvg} viewBox="0 0 1400 60" preserveAspectRatio="none">
          <path ref={ropePathRef} d={ropeD} className={styles.ropePath} />
        </svg>

        {/* Cards Row — rendered twice for seamless loop */}
        <div className={styles.cardsRow}>
          {[...MILESTONES, ...MILESTONES].map((m, idx) => (
            <div
              key={`card-${idx}`}
              ref={idx < MILESTONES.length ? (el) => setCardRef(el, idx) : undefined}
              className={`${styles.hangingCard} ${styles[m.swing]}`}
            >
              {/* Clip String */}
              <div className={styles.clipString} />

              {/* Clip */}
              <div className={styles.clip}>
                <div className={styles.clipBody} />
              </div>

              {/* Card */}
              <div className={styles.cardBody}>
                <div className={styles.cardImageWrapper}>
                  {m.image ? (
                    <img src={m.image} alt={m.title} className={styles.cardImage} />
                  ) : (
                    <div className={styles.cardImagePlaceholder}>
                      {m.emoji}
                    </div>
                  )}
                </div>

                <div className={styles.cardText}>
                  <div className={styles.milestoneBadge}>{m.id}</div>
                  <h3 className={styles.cardTitle}>{m.title}</h3>
                  <p className={styles.cardDesc}>{m.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Glass Trust Strip */}
      <div ref={trustRef} className={styles.trustStrip} style={{ opacity: 0 }}>
        <div className={styles.trustGlass}>
          {TRUST_ITEMS.map((item, i) => (
            <div key={i} className={styles.trustItem}>
              <div className={styles.trustIcon}>{item.icon}</div>
              <div>
                <div className={styles.trustLabel}>{item.label}</div>
                <div className={styles.trustSub}>{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollArrow}>↓</div>
        <span className={styles.scrollText}>Scroll to explore</span>
      </div>
    </section>
  );
}
