/* ═══════════════════════════════════════════════════
   Hero.jsx — Bloom Room Hero Section
   React + Framer Motion + GSAP animations
   ═══════════════════════════════════════════════════ */

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';
import {
  createEntranceTimeline,
  createScrollAnimations,
  create3DParallax,
  createMagneticEffect,
  createCursorGlow,
  createRipple,
} from './animations';

/* ── SVG Icons ─────────────────────────────────── */
const TelegramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
  </svg>
);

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

/* ── Hero Component ────────────────────────────── */
export default function Hero() {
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

    // Small delay to ensure DOM is painted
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
      });
      cleanupFns.push(() => tl.kill());

      /* 3. Scroll Animations */
      createScrollAnimations({
        heroCard: heroCardRef.current,
        bouquet: bouquetRef.current,
        skyBack: skyBackRef.current,
        skyMid: skyMidRef.current,
        skyFront: skyFrontRef.current,
        titleContainer: titleContainerRef.current,
        navbar: navbarRef.current,
      });

      /* 4. 3D Perspective Parallax */
      const cleanupParallax = create3DParallax(heroCardRef.current, [
        { el: bouquetRef.current, rotateXFactor: 5, rotateYFactor: 8, translateZFactor: 50 },
        { el: flower1Ref.current, rotateXFactor: 4, rotateYFactor: 6, translateZFactor: 40 },
        { el: flower2Ref.current, rotateXFactor: 4, rotateYFactor: 6, translateZFactor: 40 },
        { el: skyFrontRef.current, rotateXFactor: 2, rotateYFactor: 3, translateZFactor: 20 },
        { el: skyMidRef.current, rotateXFactor: 1.5, rotateYFactor: 2, translateZFactor: 10 },
        { el: titleContainerRef.current, rotateXFactor: 3, rotateYFactor: 4, translateZFactor: 30 },
        { el: navbarRef.current, rotateXFactor: 0.5, rotateYFactor: 1, translateZFactor: 5 },
      ]);
      cleanupFns.push(cleanupParallax);

      /* 5. Magnetic Buttons */
      if (btnPrimaryRef.current) {
        cleanupFns.push(createMagneticEffect(btnPrimaryRef.current, 6));
      }
      if (btnSecondaryRef.current) {
        cleanupFns.push(createMagneticEffect(btnSecondaryRef.current, 6));
      }

      /* 6. Cursor Glow */
      if (cursorOuterRef.current && cursorInnerRef.current) {
        cleanupFns.push(createCursorGlow(cursorOuterRef.current, cursorInnerRef.current));
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      cleanupFns.forEach((fn) => fn && fn());
    };
  }, []);

  /* ── Ripple Handler ────────────────────────── */
  const handleRipple = useCallback((e) => {
    createRipple(e, e.currentTarget);
  }, []);

  /* ── Render ────────────────────────────────── */
  return (
    <>
      {/* Cursor Glow */}
      <div ref={cursorOuterRef} className={styles.cursorGlowOuter} />
      <div ref={cursorInnerRef} className={styles.cursorGlowInner} />

      <section className={styles.heroOuter}>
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

            {/* Center Logo — independent so it shows on mobile too */}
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
                        layoutId="activeIndicator"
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
                        layoutId="activeIndicator"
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

          {/* ── Hero Content ───────────────── */}
          <div className={styles.heroContent}>
            {/* Title */}
            <div ref={titleContainerRef} className={styles.titleContainer}>
              <h1 className={styles.title}>
                {titleLetters.map(({ char, isSpace, key }) => {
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
                    <span
                      key={key}
                      ref={(el) => setLetterRef(el, key)}
                      className={letterClass}
                      style={{ opacity: 0 }}
                    >
                      {char}
                    </span>
                  );
                })}
                <span className={styles.titleShimmer} />
              </h1>
            </div>

            {/* Bouquet */}
            <div ref={bouquetRef} className={styles.bouquetContainer}>
              <img
                src="/assets/heromain.png"
                alt="Yagna Mother & Baby"
                className={styles.bouquetImage}
                loading="eager"
              />
            </div>

            {/* Decorative Flowers */}
            <img
              ref={flower1Ref}
              src="/assets/flower-1.png"
              alt=""
              className={styles.decoFlower}
              style={{ opacity: 0 }}
            />
            <img
              ref={flower2Ref}
              src="/assets/flower-2.png"
              alt=""
              className={styles.decoFlower2}
              style={{ opacity: 0 }}
            />

          </div>

          {/* ── Bottom Content ─────────────── */}
          <div className={styles.bottomContent}>
            <div ref={descriptionRef} className={styles.glassCard} style={{ opacity: 0 }}>
              {/* Circular Lotus Badge */}
              <div className={styles.cardLotusBadge}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7B4F9D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C9 7 4 9 4 14a8 8 0 0 0 16 0c0-5-5-7-8-12z" />
                  <path d="M12 8c-2 3-5 5-5 8a5 5 0 0 0 10 0c0-3-3-5-5-8z" />
                </svg>
              </div>



              <p className={styles.description}>
                Supporting mothers with expert <span className={styles.purpleHighlight}>pregnancy care</span>, compassionate <span className={styles.purpleHighlight}>lactation guidance</span>, and confident <span className={styles.purpleHighlight}>parenting</span> every step of the way.
              </p>
            </div>

            <div className={styles.ctaGroup}>
              <motion.button
                ref={btnPrimaryRef}
                className={styles.btnPrimary}
                onClick={handleRipple}
                whileTap={{ scale: 0.97 }}
                style={{ opacity: 0 }}
              >
                <span>Book Consultation</span>
                <svg className={styles.btnArrow} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </motion.button>
              <motion.button
                ref={btnSecondaryRef}
                className={styles.btnSecondary}
                onClick={handleRipple}
                whileTap={{ scale: 0.97 }}
                style={{ opacity: 0 }}
              >
                <span>Explore Journey</span>
                <svg className={styles.btnArrow} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </motion.button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
