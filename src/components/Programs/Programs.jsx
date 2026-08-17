/* ═══════════════════════════════════════════════════
   Programs.jsx — Section 5 Our Programs
   PINNED SCROLL REELS SHOWCASE:
   - Section pins statically in place on scroll
   - Scrolling down changes video reels step-by-step (Reel 1 -> 2 -> 3 -> 4)
   - Unpins automatically after Reel 4 to proceed to next section
   - Clicking tab buttons smoothly updates reel & scroll position
   ═══════════════════════════════════════════════════ */

import { useEffect, useRef, useState } from 'react';
import styles from './Programs.module.css';
import { createProgramsSequence } from './programsAnimations';
import { IconFlower } from '../common/Icons';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/* ── Program Cards Data ──────────────────────────── */
const PROGRAM_CARDS = [
  {
    id: 'pregnancy',
    theme: 'Peach',
    cardClass: styles.cardPeach,
    titleClass: styles.titlePeach,
    ctaClass: styles.ctaPeach,
    badgeGlowClass: styles.badgePeach,
    badgeColorClass: styles.badgeIconPeach,
    playClass: styles.playPeach,
    heartClass: styles.heartPeach,
    title: 'Pregnancy Programs',
    desc: 'Complete guidance for a healthy pregnancy.',
    video: '/assets/Pregnancy program.mp4',
    likes: '64.3 k',
    comments: '177',
    audioName: 'Yagna Care • Pregnancy Wellness Audio',
    features: [
      'Prenatal wellness & birth prep',
      '1-on-1 expert consultations',
      'Mindful breathing & posture',
    ],
    icon: (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12.5 7.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
        <path d="M11 10c-1.5 1-2.5 2.5-2.5 4.5 0 2.5 1 4 2 6 .8 1.6 1.8 3.5 2.5 5.5" />
        <path d="M11.5 10c2.5 0 4.5 2 4.5 5 0 2.5-1.5 4.5-3.5 5.5" />
        <path d="M10 13c1.5 1.5 3 2 4.5 2" />
        <path d="M22 15.5c-1-1-2.4-.4-2.4.9 0 1.5 2.4 3 2.4 3s2.4-1.5 2.4-3c0-1.3-1.4-1.9-2.4-.9z" fill="none" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    id: 'newborn',
    theme: 'Lavender',
    cardClass: styles.cardLavender,
    titleClass: styles.titleLavender,
    ctaClass: styles.ctaLavender,
    badgeGlowClass: styles.badgeLavender,
    badgeColorClass: styles.badgeIconLavender,
    playClass: styles.playLavender,
    heartClass: styles.heartLavender,
    title: 'Newborn Care',
    desc: 'Complete care & guidance for your newborn.',
    video: '/assets/Newborn care.mp4',
    likes: '82.5 k',
    comments: '243',
    audioName: 'Yagna Care • Newborn Soothing Audio',
    features: [
      'Gentle massage & bath care',
      'Lactation & latching support',
      'Sleep routine & soothing care',
    ],
    icon: (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 6c-.8-1.8-2.2-2.5-2.2-2.5" />
        <circle cx="14" cy="15" r="7.5" />
        <circle cx="11.2" cy="14" r="1.1" fill="currentColor" />
        <circle cx="16.8" cy="14" r="1.1" fill="currentColor" />
        <path d="M11.8 17.5c1.2 1 3.2 1 4.4 0" />
        <path d="M22.5 19.5c-.9-.9-2.2-.3-2.2.8 0 1.4 2.2 2.7 2.2 2.7s2.2-1.3 2.2-2.7c0-1.1-1.3-1.7-2.2-.8z" fill="none" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    id: 'parenting',
    theme: 'Sage',
    cardClass: styles.cardSage,
    titleClass: styles.titleSage,
    ctaClass: styles.ctaSage,
    badgeGlowClass: styles.badgeSage,
    badgeColorClass: styles.badgeIconSage,
    playClass: styles.playSage,
    heartClass: styles.heartSage,
    title: 'Parenting Programs',
    desc: 'Build strong bonds & raise happy children.',
    video: '/assets/Parenting Programs .mp4',
    likes: '59.1 k',
    comments: '189',
    audioName: 'Yagna Care • Mindful Parenting Audio',
    features: [
      'Mindful parenting workshops',
      'Partner involvement circles',
      'Emotional resilience care',
    ],
    icon: (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="13" cy="7" r="3" />
        <path d="M7 23v-2.5c0-2.8 2.2-5 5-5h1.5" />
        <circle cx="19" cy="15" r="2.2" />
        <path d="M16 23v-1.5c0-1.8 1.4-3.2 3-3.2h.5" />
        <path d="M24 20.5c-.8-.8-2-.3-2 .8 0 1.3 2 2.5 2 2.5s2-1.2 2-2.5c0-1.1-1.2-1.6-2-.8z" fill="none" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    id: 'wellness',
    theme: 'Sky',
    cardClass: styles.cardSky,
    titleClass: styles.titleSky,
    ctaClass: styles.ctaSky,
    badgeGlowClass: styles.badgeSky,
    badgeColorClass: styles.badgeIconSky,
    playClass: styles.playSky,
    heartClass: styles.heartSky,
    title: 'Wellness & Beyond',
    desc: 'Holistic physical & emotional well-being.',
    video: '/assets/Wellness & Beyond.mp4',
    likes: '94.8 k',
    comments: '312',
    audioName: 'Yagna Care • Postpartum Fitness Audio',
    features: [
      'Postpartum recovery & yoga',
      'Nutritional guidance for mom',
      '24/7 care circle support',
    ],
    icon: (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 5c-3 4.5-4.5 9-4.5 13.5 0 2.5 2 4.5 4.5 4.5 2.5 0 4.5-2 4.5-4.5C20.5 14 19 9.5 16 5z" />
        <path d="M16 23c-4.5-.8-8.5-4.5-9.5-9.5 0 4.8 3.5 9.5 9.5 9.5z" />
        <path d="M16 23c4.5-.8 8.5-4.5 9.5-9.5 0 4.8-3.5 9.5-9.5 9.5z" />
        <path d="M16 23c-6-3-10.5-6-11-10 0 5 4.5 10 11 10z" />
        <path d="M16 23c6-3 10.5-6 11-10 0 5 4.5 10 11 10z" />
      </svg>
    ),
  },
];

export default function Programs({ onReadMore }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProgram = PROGRAM_CARDS[activeIndex];

  /* Live Present Time Clock */
  const [currentTime, setCurrentTime] = useState(() => {
    const now = new Date();
    const hours = now.getHours() % 12 || 12;
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hours = now.getHours() % 12 || 12;
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 10000);
    return () => clearInterval(interval);
  }, []);

  /* Animation Refs */
  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headlineRef = useRef(null);
  const subtitleRef = useRef(null);
  const stageRef = useRef(null);
  const viewBtnRef = useRef(null);
  const trustRibbonRef = useRef(null);

  /* Tab click handler */
  const handleTabClick = (idx) => {
    setActiveIndex(idx);
    const st = ScrollTrigger.getAll().find((t) => t.trigger === sectionRef.current);
    if (st) {
      const targetScroll = st.start + (idx / 3) * (st.end - st.start);
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  };

  /* GSAP Animations & Scroll Pinning */
  useEffect(() => {
    const timer = setTimeout(() => {
      const cleanup = createProgramsSequence(
        {
          section: sectionRef.current,
          eyebrow: eyebrowRef.current,
          headline: headlineRef.current,
          subtitle: subtitleRef.current,
          cardsGrid: stageRef.current,
          viewBtn: viewBtnRef.current,
          trustRibbon: trustRibbonRef.current,
        },
        (newStepIndex) => {
          setActiveIndex(newStepIndex);
        }
      );
      return cleanup;
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={sectionRef} className={styles.programsSection} id="our-programs">
      {/* Ambient Wave */}
      <div className={styles.ambientWave} />

      {/* ── Section Header ─────────────────────────── */}
      <div className={styles.headerWrap}>
        <div ref={eyebrowRef} className={styles.eyebrow}>
          <IconFlower size={14} color="#7C3AED" />
          OUR PROGRAMS
          <IconFlower size={14} color="#7C3AED" />
        </div>

        <h2 ref={headlineRef} className={styles.headline}>
          <span>PROGRAMS DESIGNED FOR</span>
          <span className={styles.headlineHighlight}>EVERY STEP OF YOUR JOURNEY</span>
        </h2>

        <div className={styles.dividerWrap}>
          <div className={styles.dividerLine} />
          <span className={styles.dividerIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 3c-2.5 3-4.5 6-4.5 9 0 3 2 5.5 4.5 7 2.5-1.5 4.5-4 4.5-7 0-3-2-6-4.5-9z" />
              <path d="M12 19c-4-1.5-7-4-8-7 0 4 3 7 8 7z" />
              <path d="M12 19c4-1.5 7-4 8-7 0 4 3 7 8 7z" />
            </svg>
          </span>
          <div className={styles.dividerLine} />
        </div>

        <p ref={subtitleRef} className={styles.subtitle}>
          Evidence-based, expert-led programs empowering your journey from pregnancy to parenthood.
        </p>
      </div>

      {/* ── 📱 SINGLE SMARTPHONE REELS SHOWCASE STAGE 📱 ── */}
      <div ref={stageRef} className={styles.singlePhoneStageWrap}>

        {/* Inline Responsive SVG ClipPath for Real Feeding Bottle Silhouette (Waist Contour + Glass Base) */}
        <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }}>
          <defs>
            <clipPath id="yagnaBottleBodyClip" clipPathUnits="objectBoundingBox">
              <path d="M 0.22,0 L 0.78,0 L 0.78,0.015 C 0.84,0.050 0.92,0.100 0.95,0.140 C 0.975,0.170 0.98,0.200 0.98,0.240 L 0.98,0.86 C 0.98,0.96 0.92,1.0 0.82,1.0 L 0.18,1.0 C 0.08,1.0 0.02,0.96 0.02,0.86 L 0.02,0.240 C 0.02,0.200 0.025,0.170 0.05,0.140 C 0.08,0.100 0.16,0.050 0.22,0.015 Z" />
            </clipPath>

            {/* Frosted glass rim border gradient — neutral silver-white shimmer */}
            <linearGradient id="yagnaGlassRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="15%"  stopColor="#E8E8EE" stopOpacity="0.85" />
              <stop offset="35%"  stopColor="#D4D4DE" stopOpacity="0.78" />
              <stop offset="50%"  stopColor="#E0E0EA" stopOpacity="0.75" />
              <stop offset="65%"  stopColor="#D8D8E6" stopOpacity="0.80" />
              <stop offset="82%"  stopColor="#E4E4EE" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
            </linearGradient>

            {/* Frosted inner edge highlight — bright white specular */}
            <linearGradient id="yagnaGlassInnerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#FFFFFF" stopOpacity="1.00" />
              <stop offset="25%"  stopColor="#FFFFFF" stopOpacity="0.70" />
              <stop offset="55%"  stopColor="#FFFFFF" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
            </linearGradient>

            {/* Frosted body frost fill — very faint neutral translucent */}
            <linearGradient id="yagnaGlassFrostGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#F0F0F5" stopOpacity="0.30" />
              <stop offset="50%"  stopColor="#FFFFFF" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#EBEBF2" stopOpacity="0.22" />
            </linearGradient>

            {/* Subtle neutral glow halo */}
            <filter id="yagnaGlassGlow" x="-8%" y="-8%" width="116%" height="116%">
              <feGaussianBlur stdDeviation="2.5" result="glow" />
              <feMerge>
                <feMergeNode in="glow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        </svg>

        {/* ── LEFT COLUMN: 🍼 3D FEEDING BOTTLE CONTAINER ── */}
        <div className={styles.infoSideCol}>
          <div className={styles.feedingBottle}>

            {/* 1. Unified Bottle Cap Assembly (Nipple + Cap PNG Asset) */}
            <div className={styles.bottleCapAssembly}>
              <img
                src="/assets/bottle-cap.png"
                alt="Bottle Cap Assembly"
                className={styles.bottleCapImg}
              />
              <div className={styles.collarTextOverlay}>
                <span className={styles.collarIcon}>{activeProgram.icon}</span>
                <span className={styles.collarTitle}>{activeProgram.title}</span>
              </div>
            </div>

            {/* 2. Bottle Body Container (Tapered Neck & Curved Shoulder Silhouette) */}
            <div className={styles.bottleBodyWrap}>
              <div className={styles.bottleBodyStage}>
                <div
                  className={styles.bottle3DCylinder}
                  style={{ transform: `rotateY(-${activeIndex * 90}deg)` }}
                >
                  {PROGRAM_CARDS.map((prog, idx) => (
                    <div
                      key={prog.id}
                      className={`${styles.bottleFaceCard} ${styles[`face${idx}`]} ${styles[`detail_${prog.theme}`]}`}
                    >
                      {/* Glass Bottle Lighting Highlights */}
                      <div className={styles.bottleHighlightGleam} />
                      <div className={styles.bottleBaseRefraction} />

                      <div className={styles.cardHeaderRow}>
                        <div className={`${styles.badgeContainer} ${prog.badgeGlowClass}`}>
                          <span className={prog.badgeColorClass}>{prog.icon}</span>
                        </div>
                      </div>

                      <h3 className={`${styles.activeTitle} ${prog.titleClass}`}>
                        {prog.title}
                      </h3>

                      <p className={styles.activeDesc}>{prog.desc}</p>

                      {/* Feature Highlights */}
                      <ul className={styles.featureList}>
                        {prog.features.map((feat, fIdx) => (
                          <li key={fIdx} className={styles.featureItem}>
                            <span className={styles.featureCheck}>✓</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      {/* CTA Button */}
                      <button
                        className={`${styles.activeCtaBtn} ${prog.ctaClass}`}
                        onClick={() => {
                          if (onReadMore) onReadMore();
                        }}
                      >
                        <span>Explore Program</span>
                        <span className={styles.ctaArrow}>→</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Glass Bottle Outline SVG Overlay — multi-layer glass effect */}
              <svg
                className={styles.bottleOutlineSvg}
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {/* Layer 1: Outer neutral grey glow halo (blurred backdrop) */}
                <path
                  d="M 22,0.5 L 78,0.5 L 78,1.5 C 84,5.0 92,10.0 95,14.0 C 97.5,17.0 98,20.0 98,24.0 L 98,86 C 98,96 92,99.5 82,99.5 L 18,99.5 C 8,99.5 2,96 2,86 L 2,24.0 C 2,20.0 2.5,17.0 5,14.0 C 8,10.0 16,5.0 22,1.5 Z"
                  fill="none"
                  stroke="rgba(180,180,200,0.22)"
                  strokeWidth="9"
                  filter="url(#yagnaGlassGlow)"
                  vectorEffect="non-scaling-stroke"
                />
                {/* Layer 2: Thick glass rim with diagonal shimmer gradient */}
                <path
                  d="M 22,0.5 L 78,0.5 L 78,1.5 C 84,5.0 92,10.0 95,14.0 C 97.5,17.0 98,20.0 98,24.0 L 98,86 C 98,96 92,99.5 82,99.5 L 18,99.5 C 8,99.5 2,96 2,86 L 2,24.0 C 2,20.0 2.5,17.0 5,14.0 C 8,10.0 16,5.0 22,1.5 Z"
                  fill="none"
                  stroke="url(#yagnaGlassRimGrad)"
                  strokeWidth="5.5"
                  vectorEffect="non-scaling-stroke"
                />
                {/* Layer 3: Translucent frost fill — gives the body a glass interior depth */}
                <path
                  d="M 22,0.5 L 78,0.5 L 78,1.5 C 84,5.0 92,10.0 95,14.0 C 97.5,17.0 98,20.0 98,24.0 L 98,86 C 98,96 92,99.5 82,99.5 L 18,99.5 C 8,99.5 2,96 2,86 L 2,24.0 C 2,20.0 2.5,17.0 5,14.0 C 8,10.0 16,5.0 22,1.5 Z"
                  fill="url(#yagnaGlassFrostGrad)"
                  stroke="none"
                />
                {/* Layer 4: Outer bright white specular catch-light (top-left edge) */}
                <path
                  d="M 22,0.5 L 78,0.5 L 78,1.5 C 84,5.0 92,10.0 95,14.0 C 97.5,17.0 98,20.0 98,24.0 L 98,86 C 98,96 92,99.5 82,99.5 L 18,99.5 C 8,99.5 2,96 2,86 L 2,24.0 C 2,20.0 2.5,17.0 5,14.0 C 8,10.0 16,5.0 22,1.5 Z"
                  fill="none"
                  stroke="url(#yagnaGlassInnerGrad)"
                  strokeWidth="2.2"
                  vectorEffect="non-scaling-stroke"
                />
                {/* Layer 5: Fine inner edge bright line — crisp glass rim depth */}
                <path
                  d="M 22,0.5 L 78,0.5 L 78,1.5 C 84,5.0 92,10.0 95,14.0 C 97.5,17.0 98,20.0 98,24.0 L 98,86 C 98,96 92,99.5 82,99.5 L 18,99.5 C 8,99.5 2,96 2,86 L 2,24.0 C 2,20.0 2.5,17.0 5,14.0 C 8,10.0 16,5.0 22,1.5 Z"
                  fill="none"
                  stroke="rgba(255,255,255,0.80)"
                  strokeWidth="0.8"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            {/* 3. Thick 3D Glass Bottle Base Rim */}
            <div className={styles.bottleBase} />

            {/* 4. Contact Ground Shadow + Lavender-Blue Glow Beneath Base */}
            <div className={styles.bottleGroundShadow} />

          </div>
        </div>

        {/* ── RIGHT COLUMN: REALISTIC iPHONE MOCKUP (DYNAMIC ISLAND EXACT MATCH) ── */}
        <div className={styles.phoneSideCol}>
          <div className={styles.iphoneDeviceFrame}>
            {/* Hardware Side Buttons */}
            <div className={styles.sideBtnMute} />
            <div className={styles.sideBtnVolUp} />
            <div className={styles.sideBtnVolDown} />
            <div className={styles.sideBtnPower} />

            {/* Phone Screen Display */}
            <div className={styles.iphoneScreen}>

              {/* 1. DYNAMIC ISLAND TOP HEADER */}
              <div className={styles.dynamicIslandHeader}>
                {/* Left Time */}
                <span className={styles.statusTime}>{currentTime}</span>

                {/* Floating Center Dynamic Island Pill */}
                <div className={styles.dynamicIslandPill}>
                  <div className={styles.cameraLensDot} />
                </div>

                {/* Right Status Icons */}
                <div className={styles.statusIcons}>
                  {/* Cellular Signal Bars */}
                  <svg width="15" height="11" viewBox="0 0 18 12" fill="#FFFFFF">
                    <rect x="0" y="8" width="3" height="4" rx="0.5" />
                    <rect x="5" y="5.5" width="3" height="6.5" rx="0.5" />
                    <rect x="10" y="3" width="3" height="9" rx="0.5" />
                    <rect x="15" y="0" width="3" height="12" rx="0.5" />
                  </svg>
                  {/* WiFi */}
                  <svg width="14" height="11" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M12 20h.01" />
                    <path d="M8.5 16.4a5 5 0 0 1 7 0" />
                    <path d="M5 12.8a10 10 0 0 1 14 0" />
                  </svg>
                  {/* Battery */}
                  <div className={styles.batteryIcon}>
                    <div className={styles.batteryFill} />
                  </div>
                </div>
              </div>

              {/* 2. Instagram Reels Header (Below Dynamic Island) */}
              <div className={styles.reelsHeaderBar}>
                <span className={styles.reelsHeaderTitle}>Reels</span>
                <div className={styles.reelsHeaderIcons}>
                  {/* Camera Icon */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                  {/* Menu Icon */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2">
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </svg>
                </div>
              </div>

              {/* 3. Screen Video Area */}
              <div className={styles.screenVideoArea}>
                <div
                  className={styles.reelsTrack}
                  style={{ transform: `translateY(-${activeIndex * 100}%)` }}
                >
                  {PROGRAM_CARDS.map((prog) => (
                    <div key={prog.id} className={styles.reelSlide}>
                      <video
                        src={prog.video}
                        className={styles.reelVideo}
                        autoPlay
                        loop
                        muted
                        playsInline
                      />

                      {/* Reel Right Action Stack */}
                      <div className={styles.reelActionStack}>
                        {/* Heart Like */}
                        <div className={styles.actionItem}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.78-8.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                          </svg>
                          <span className={styles.actionCount}>{prog.likes}</span>
                        </div>

                        {/* Comment */}
                        <div className={styles.actionItem}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2">
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                          </svg>
                          <span className={styles.actionCount}>{prog.comments}</span>
                        </div>

                        {/* Share Paper Plane */}
                        <div className={styles.actionItem}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2">
                            <line x1="22" y1="2" x2="11" y2="13" />
                            <polygon points="22 2 15 22 11 13 2 9 22 2" />
                          </svg>
                        </div>

                        {/* Three Dots Menu */}
                        <div className={styles.actionItem}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2">
                            <circle cx="12" cy="5" r="1.5" fill="#FFFFFF" />
                            <circle cx="12" cy="12" r="1.5" fill="#FFFFFF" />
                            <circle cx="12" cy="19" r="1.5" fill="#FFFFFF" />
                          </svg>
                        </div>

                        {/* Audio Album Cover Square Thumbnail */}
                        <div className={styles.audioCoverThumb}>
                          <img src="/assets/founder.png" alt="Audio Thumbnail" />
                        </div>
                      </div>

                      {/* Reel Bottom Left Creator & Caption Meta */}
                      <div className={styles.reelBottomMeta}>
                        <div className={styles.creatorRow}>
                          <img src="/assets/founder.png" alt="Yagna Founder" className={styles.creatorAvatar} />
                          <span className={styles.creatorHandle}>yagna.official</span>
                          <button className={styles.followPill}>Follow</button>
                        </div>

                        <p className={styles.reelCaption}>
                          {prog.title} — {prog.desc} #YagnaCare #Motherhood
                        </p>

                        <div className={styles.audioTickerRow}>
                          <span className={styles.audioIcon}>🎵</span>
                          <span className={styles.audioName}>{prog.audioName}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. SOLID BLACK APP BOTTOM NAVBAR CONTAINER */}
              <div className={styles.appBottomNavbarContainer}>
                <div className={styles.navbarIconsRow}>
                  {/* Home Icon with Red Dot */}
                  <div className={styles.navItemWrap}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2">
                      <path d="M3 9.5L12 3l9 6.5V20a1.5 1.5 0 0 1-1.5 1.5h-5a1.5 1.5 0 0 1-1.5-1.5v-5h-2v5A1.5 1.5 0 0 1 9.5 21.5h-5A1.5 1.5 0 0 1 3 20V9.5z" />
                    </svg>
                    <div className={styles.redDot} />
                  </div>

                  {/* Search Icon */}
                  <div className={styles.navItemWrap}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2">
                      <circle cx="11" cy="11" r="7.5" />
                      <line x1="16.5" y1="16.5" x2="21" y2="21" />
                    </svg>
                  </div>

                  {/* Reels Active Icon */}
                  <div className={styles.navItemWrap}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFFFFF">
                      <path d="M18 4H6C4.9 4 4 4.9 4 6v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-6 11.5v-7l5.5 3.5-5.5 3.5z" />
                    </svg>
                  </div>

                  {/* Heart Icon */}
                  <div className={styles.navItemWrap}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.78-8.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </div>

                  {/* Profile Avatar Icon with Red Dot */}
                  <div className={styles.navItemWrap}>
                    <div className={styles.navProfileAvatar}>
                      <img src="/assets/founder.png" alt="Profile" />
                    </div>
                    <div className={styles.redDot} />
                  </div>
                </div>

                {/* iPhone Home Indicator White Bar */}
                <div className={styles.iphoneHomeIndicator} />
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* ── Bottom Call to Action & Trust Ribbon ───── */}
      <div className={styles.bottomWrap}>
        <button
          ref={viewBtnRef}
          className={styles.viewAllBtn}
          onClick={() => {
            if (onReadMore) onReadMore();
          }}
        >
          View All Programs
          <span className={styles.btnArrowCircle}>→</span>
        </button>

        <div ref={trustRibbonRef} className={styles.trustRibbon}>
          <span className={styles.trustHeart}>♥</span>
          Trusted by thousands of parents on their journey
        </div>
      </div>
    </section>
  );
}
