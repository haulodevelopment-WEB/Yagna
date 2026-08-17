/* ═══════════════════════════════════════════════════
   DuplicateHero.jsx — Split 2-Column Hero Section
   Matches reference 2-column layout with Yagna assets
   ═══════════════════════════════════════════════════ */

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import styles from './DuplicateHero.module.css';
import {
  createEntranceTimeline,
  createScrollAnimations,
  create3DParallax,
  createMagneticEffect,
  createCursorGlow,
  createRipple,
} from './animations';

/* ── SVG Icons ─────────────────────────────────── */
const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);

const ProfileIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

/* ── Navigation Links ──────────────────────────── */
const NAV_LINKS_LEFT = ['HOME', 'JOURNEY', 'PROGRAMS'];
const NAV_LINKS_RIGHT = ['RESOURCES', 'ABOUT', 'CONTACT'];

/* ── Title Split into Letters ──────────────────── */
const TITLE_TEXT = 'WHERE MOTHERHOOD BEGINS';

function splitTitle(text) {
  return text.split('').map((char, i) => ({
    char,
    isSpace: char === ' ',
    key: i,
  }));
}

/* ── Duplicate Hero Component ─────────────────── */
export default function DuplicateHero() {
  const [activeLink, setActiveLink] = useState('HOME');

  /* Refs */
  const heroCardRef = useRef(null);
  const navbarRef = useRef(null);
  const titleContainerRef = useRef(null);
  const letterRefs = useRef([]);
  const bouquetRef = useRef(null);
  const descriptionRef = useRef(null);
  const btnPrimaryRef = useRef(null);
  const btnSecondaryRef = useRef(null);
  const rightFrameRef = useRef(null);

  const skyBackRef = useRef(null);
  const skyMidRef = useRef(null);
  const skyFrontRef = useRef(null);
  const cursorOuterRef = useRef(null);
  const cursorInnerRef = useRef(null);

  const flower1Ref = useRef(null);
  const flower2Ref = useRef(null);

  const titleLetters = splitTitle(TITLE_TEXT);

  /* Set letter ref */
  const setLetterRef = useCallback((el, idx) => {
    letterRefs.current[idx] = el;
  }, []);

  /* ── Initialize all animations ─────────────── */
  useEffect(() => {
    const cleanupFns = [];

    const timer = setTimeout(() => {
      /* 1. Entrance Timeline */
      const tl = createEntranceTimeline({
        heroCard: heroCardRef.current,
        navbar: navbarRef.current,
        titleLetters: letterRefs.current.filter(Boolean),
        bouquet: bouquetRef.current,
        description: descriptionRef.current,
        ctaButtons: [btnPrimaryRef.current, btnSecondaryRef.current].filter(Boolean),
        flowers: [flower1Ref.current, flower2Ref.current].filter(Boolean),
        rightFrame: rightFrameRef.current,
      });
      cleanupFns.push(() => tl.kill());

      /* 2. Scroll Animations */
      createScrollAnimations({
        heroCard: heroCardRef.current,
        bouquet: bouquetRef.current,
        skyBack: skyBackRef.current,
        skyMid: skyMidRef.current,
        skyFront: skyFrontRef.current,
        titleContainer: titleContainerRef.current,
        navbar: navbarRef.current,
      });

      /* 3. 3D Perspective Parallax */
      const cleanupParallax = create3DParallax(heroCardRef.current, [
        { el: bouquetRef.current, rotateXFactor: 5, rotateYFactor: 8, translateZFactor: 40 },
        { el: rightFrameRef.current, rotateXFactor: 3, rotateYFactor: 5, translateZFactor: 20 },
        { el: flower1Ref.current, rotateXFactor: 4, rotateYFactor: 6, translateZFactor: 35 },
        { el: flower2Ref.current, rotateXFactor: 4, rotateYFactor: 6, translateZFactor: 35 },
        { el: skyFrontRef.current, rotateXFactor: 2, rotateYFactor: 3, translateZFactor: 15 },
        { el: skyMidRef.current, rotateXFactor: 1.5, rotateYFactor: 2, translateZFactor: 10 },
        { el: titleContainerRef.current, rotateXFactor: 2, rotateYFactor: 3, translateZFactor: 25 },
        { el: navbarRef.current, rotateXFactor: 0.5, rotateYFactor: 1, translateZFactor: 5 },
      ]);
      cleanupFns.push(cleanupParallax);

      /* 4. Cursor Glow */
      if (cursorOuterRef.current && cursorInnerRef.current) {
        cleanupFns.push(createCursorGlow(cursorOuterRef.current, cursorInnerRef.current));
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      cleanupFns.forEach((fn) => fn && fn());
    };
  }, []);

  /* ── Render ────────────────────────────────── */
  return (
    <>
      {/* Cursor Glow */}
      <div ref={cursorOuterRef} className={styles.cursorGlowOuter} />
      <div ref={cursorInnerRef} className={styles.cursorGlowInner} />

      <section className={styles.heroOuter} aria-label="Duplicate Hero Section">
        {/* Card */}
        <div ref={heroCardRef} className={styles.heroCard} style={{ opacity: 0 }}>
          {/* ── Sky Background (3 layers) ──── */}
          <div className={styles.skyContainer}>
            <div
              ref={skyBackRef}
              className={`${styles.skyBack} ${styles.skyBackDrift}`}
              style={{ backgroundImage: 'url(/assets/sky-back.png)' }}
            />
            <div
              ref={skyMidRef}
              className={`${styles.skyMid} ${styles.skyMidDrift}`}
              style={{ backgroundImage: 'url(/assets/sky-mid.png)' }}
            />
            <div
              ref={skyFrontRef}
              className={`${styles.skyFront} ${styles.skyFrontDrift}`}
              style={{ backgroundImage: 'url(/assets/sky-front.png)' }}
            />

            {/* Cinematic Light */}
            <div className={styles.cinematicLight} />

            {/* Light Rays */}
            <div className={styles.lightRays} />
          </div>

          {/* ── Floating Particles ──────────── */}
          <div className={styles.particlesContainer}>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className={styles.particle} />
            ))}
          </div>

          {/* ── Navbar ─────────────────────── */}
          <nav ref={navbarRef} className={styles.navbar}>
            <div className={styles.navLeft}>
              <img
                src="/assets/YAGNA typo (1).png"
                alt="Yagna Logo"
                className={styles.navLogo}
              />
            </div>

            {/* Center Logo */}
            <div className={styles.navCenterLogoWrap}>
              <img
                src="/assets/logo 2.png"
                alt="Yagna Center Logo"
                className={styles.navCenterLogo}
              />
            </div>

            <div className={styles.navCenter}>
              {NAV_LINKS_LEFT.map((link) => {
                const isActive = activeLink === link;
                return (
                  <a
                    key={link}
                    href="#"
                    className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveLink(link);
                    }}
                  >
                    {link}
                    {isActive && (
                      <motion.span
                        layoutId="duplicateHeroActiveIndicator"
                        className={styles.activeIndicator}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}

              {/* Central Spacer for Center Logo */}
              <div className={styles.logoSpacer} />

              {NAV_LINKS_RIGHT.map((link) => {
                const isActive = activeLink === link;
                return (
                  <a
                    key={link}
                    href="#"
                    className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveLink(link);
                    }}
                  >
                    {link}
                    {isActive && (
                      <motion.span
                        layoutId="duplicateHeroActiveIndicator"
                        className={styles.activeIndicator}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            <div className={styles.navRight}>
              <div className={styles.rightPill}>
                <motion.button
                  className={styles.pillIcon}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  aria-label="Cart"
                >
                  <CartIcon />
                </motion.button>
                <motion.button
                  className={styles.pillIcon}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  aria-label="Profile"
                >
                  <ProfileIcon />
                </motion.button>
              </div>

              {/* Mobile Hamburger Menu */}
              <button className={styles.hamburger} aria-label="Menu">
                <span className={styles.hamburgerLine} />
                <span className={styles.hamburgerLine} />
                <span className={styles.hamburgerLine} />
              </button>
            </div>
          </nav>

          {/* ── 2-Column Split Hero Layout (Matching Reference Layout) ───────────────── */}
          <div className={styles.heroSplitStage}>
            
            {/* ── LEFT COLUMN: Text, Subtitle & CTAs ── */}
            <div className={styles.leftCol}>
              
              {/* Main Headline */}
              <div ref={titleContainerRef} className={styles.titleWrap}>
                <h1 className={styles.headline}>
                  {titleLetters.map(({ char, isSpace, key }) => {
                    const isLineBreak = key === 12; // Move 'H' in HOOD to next line
                    if (isSpace) {
                      return <span key={key} className={styles.titleSpace} />;
                    }
                    const isMother = key >= 6 && key <= 11; // M O T H E R
                    const isHood = key >= 12 && key <= 15;   // H O O D
                    const letterClass = isMother
                      ? `${styles.titleLetter} ${styles.letterMother}`
                      : isHood
                      ? `${styles.titleLetter} ${styles.letterHood}`
                      : styles.titleLetter;

                    return (
                      <span key={key}>
                        {isLineBreak && <br className={styles.titleBreak} />}
                        <span
                          ref={(el) => setLetterRef(el, key)}
                          className={letterClass}
                          style={{ opacity: 0 }}
                        >
                          {char}
                        </span>
                      </span>
                    );
                  })}
                </h1>
              </div>

              {/* Subtitle Description */}
              <p ref={descriptionRef} className={styles.description} style={{ opacity: 0 }}>
                Supporting mothers with expert <span className={styles.purpleHighlight}>pregnancy care</span>, compassionate <span className={styles.purpleHighlight}>lactation guidance</span>, and confident <span className={styles.purpleHighlight}>parenting</span> every step of the way.
              </p>

              {/* CTA Buttons */}
              <div className={styles.ctaRow}>
                <button
                  ref={btnPrimaryRef}
                  className={styles.btnPrimary}
                  style={{ opacity: 0 }}
                >
                  <span>Book Consultation</span>
                  <svg className={styles.btnArrow} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </button>
                <button
                  ref={btnSecondaryRef}
                  className={styles.btnSecondary}
                  style={{ opacity: 0 }}
                >
                  <span>Explore Journey</span>
                  <svg className={styles.btnArrow} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </button>
              </div>

            </div>

            {/* ── RIGHT COLUMN: Hero Focal Image ── */}
            <div className={styles.rightCol}>
              
              <div ref={rightFrameRef} className={styles.geometricFrame}>
                {/* Focal 3D Mother & Baby Bouquet Image */}
                <div ref={bouquetRef} className={styles.bouquetWrap}>
                  <img
                    src="/assets/heromain.png"
                    alt="Yagna Mother & Baby"
                    className={styles.bouquetImg}
                    loading="eager"
                  />
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  );
}
