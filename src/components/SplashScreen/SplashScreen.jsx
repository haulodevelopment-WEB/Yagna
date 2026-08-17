/* ═══════════════════════════════════════════════════
   SplashScreen.jsx — YAGNA Premium Cinematic Splash Screen
   React + GSAP 8-Phase sequence using exact YAGNA typography asset
   ═══════════════════════════════════════════════════ */

import { useEffect, useRef } from 'react';
import styles from './SplashScreen.module.css';
import { createSplashTimeline } from './splashAnimations';

export default function SplashScreen({ onFinish }) {
  const overlayRef = useRef(null);
  const lockupRef = useRef(null);
  const logoRef = useRef(null);
  const logoGlowRef = useRef(null);
  const wordmarkImgRef = useRef(null);
  const taglineRef = useRef(null);
  const flowerLeftRef = useRef(null);
  const flowerRightRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const loadingTextRef = useRef(null);
  const bloomRef = useRef(null);

  useEffect(() => {
    // Lock body scrolling while splash is active
    document.body.style.overflow = 'hidden';

    let timeline;
    const timer = setTimeout(() => {
      timeline = createSplashTimeline({
        overlay: overlayRef.current,
        lockup: lockupRef.current,
        logo: logoRef.current,
        logoGlow: logoGlowRef.current,
        wordmarkImg: wordmarkImgRef.current,
        tagline: taglineRef.current,
        flowerLeft: flowerLeftRef.current,
        flowerRight: flowerRightRef.current,
        track: trackRef.current,
        progressBar: progressBarRef.current,
        loadingText: loadingTextRef.current,
        bloom: bloomRef.current,
        onComplete: () => {
          document.body.style.overflow = '';
          if (onFinish) onFinish();
        },
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      if (timeline) timeline.kill();
      document.body.style.overflow = '';
    };
  }, [onFinish]);

  return (
    <div ref={overlayRef} className={styles.splashOverlay} aria-label="Loading Yagna">
      {/* Light Bloom Element for Exit Phase */}
      <div ref={bloomRef} className={styles.lightBloom} />

      {/* Main Centered Content Lockup */}
      <div ref={lockupRef} className={styles.contentLockup}>

        {/* 1. Flower Logo Emblem Artwork */}
        <div ref={logoRef} className={styles.logoWrap}>
          <img
            src="/assets/splash_logo_emblem.png"
            alt="YAGNA Flower Emblem"
            className={styles.logoImg}
          />
          <div ref={logoGlowRef} className={styles.logoGlow} />
        </div>

        {/* 2. YAGNA Wordmark Typography PNG Asset */}
        <div className={styles.wordmarkContainer}>
          <img
            ref={wordmarkImgRef}
            src="/assets/yagna_typo_clean.png"
            alt="YAGNA Typography"
            className={styles.wordmarkImg}
          />
        </div>

        {/* 3. Tagline: YOUR JOURNEY, OUR CARE */}
        <div ref={taglineRef} className={styles.taglineWrap}>
          <span ref={flowerLeftRef} className={styles.flowerIcon}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="#F06A78">
              <path d="M12 2c1.5 2.5 3.5 2.5 5 2.5s2.5-1.5 2.5-3c1.5 1.5 1.5 3.5 1.5 5s2.5 1.5 3 2.5c-2.5 1.5-2.5 3.5-2.5 5s1.5 2.5 3 2.5c-1.5 1.5-3.5 1.5-5 1.5s-1.5 2.5-2.5 3c-1.5-2.5-3.5-2.5-5-2.5s-2.5 1.5-2.5 3c-1.5-1.5-1.5-3.5-1.5-5s-2.5-1.5-3-2.5c2.5-1.5 2.5-3.5 2.5-5s-1.5-2.5-3-2.5c1.5-1.5 3.5-1.5 5-1.5s1.5-2.5 2.5-3z"/>
            </svg>
          </span>
          <span className={styles.taglineText}>YOUR JOURNEY, OUR CARE</span>
          <span ref={flowerRightRef} className={styles.flowerIcon}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="#F06A78">
              <path d="M12 2c1.5 2.5 3.5 2.5 5 2.5s2.5-1.5 2.5-3c1.5 1.5 1.5 3.5 1.5 5s2.5 1.5 3 2.5c-2.5 1.5-2.5 3.5-2.5 5s1.5 2.5 3 2.5c-1.5 1.5-3.5 1.5-5 1.5s-1.5 2.5-2.5 3c-1.5-2.5-3.5-2.5-5-2.5s-2.5 1.5-2.5 3c-1.5-1.5-1.5-3.5-1.5-5s-2.5-1.5-3-2.5c2.5-1.5 2.5-3.5 2.5-5s-1.5-2.5-3-2.5c1.5-1.5 3.5-1.5 5-1.5s1.5-2.5 2.5-3z"/>
            </svg>
          </span>
        </div>

        {/* 4. Loading Bar & Subtext */}
        <div className={styles.loaderContainer}>
          <div ref={trackRef} className={styles.track}>
            <div ref={progressBarRef} className={styles.progress}>
              <div className={styles.progressGlow} />
            </div>
          </div>
          <p ref={loadingTextRef} className={styles.loadingText}>Loading with care...</p>
        </div>

      </div>
    </div>
  );
}
