import { useEffect, useRef } from 'react';
import styles from './FounderStory.module.css';
import { createFounderStoryTimeline } from './founderStoryAnimations';
import { IconFlower, IconSparkles } from '../common/Icons';

export default function FounderStory({ onReadMore }) {
  /* ── Refs for animation targets ──────────────── */
  const sectionRef = useRef(null);
  const sectionEyebrowRef = useRef(null);
  const sectionHeadlineRef = useRef(null);
  const cardRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headlineRef = useRef(null);
  const heartRef = useRef(null);
  const nameRef = useRef(null);
  const roleRef = useRef(null);
  const credRef = useRef(null);
  const bioRef = useRef(null);
  const portraitRef = useRef(null);
  const portraitGlowRef = useRef(null);

  /* ── Initialize ONE master timeline ──────────── */
  useEffect(() => {
    const timer = setTimeout(() => {
      const cleanup = createFounderStoryTimeline({
        section: sectionRef.current,
        sectionEyebrow: sectionEyebrowRef.current,
        sectionHeadline: sectionHeadlineRef.current,
        card: cardRef.current,
        eyebrow: eyebrowRef.current,
        headline: headlineRef.current,
        heart: heartRef.current,
        name: nameRef.current,
        role: roleRef.current,
        cred: credRef.current,
        bio: bioRef.current,
        portrait: portraitRef.current,
        portraitGlow: portraitGlowRef.current,
      });
      return cleanup;
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  /* ── Mouse 3D Parallax ──── */
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const px = (x / rect.width) * 2 - 1;
    const py = (y / rect.height) * 2 - 1;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${-py * 5}deg) rotateY(${px * 6}deg)`;

    if (portraitRef.current) {
      portraitRef.current.style.transform = `translate3d(${px * 10}px, ${py * 10}px, 20px)`;
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }
    if (portraitRef.current) {
      portraitRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <section ref={sectionRef} className={styles.founderSection} id="founder-story">

      {/* ── Section Heading (above card) ────── */}
      <div className={styles.headerWrap}>
        <div ref={sectionEyebrowRef} className={styles.eyebrow} style={{ opacity: 0 }}>
          <IconFlower size={14} color="#D95B6A" />
          MEET THE FOUNDER
          <IconFlower size={14} color="#D95B6A" />
        </div>

        <h2 ref={sectionHeadlineRef} className={styles.headline} style={{ opacity: 0 }}>
          <span className={styles.headlineHighlight}>FOUNDER'S STORY</span>
        </h2>
      </div>

      {/* ── Interactive Web App Card Container ── */}
      <div
        ref={cardRef}
        className={styles.founderCard}
        style={{ opacity: 0 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Ambient Gradient Mesh Background */}
        <div className={styles.meshAura} />

        {/* Light rays decorative */}
        <div className={styles.lightRays} />

        {/* Leaf/branch decorative SVG */}
        <svg className={styles.leafDecor} viewBox="0 0 120 300" fill="none">
          <path
            d="M60 300 C60 250, 40 220, 20 190 C0 160, 10 120, 40 100 C60 85, 55 60, 45 40 C35 20, 50 0, 60 0"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M60 240 C70 220, 90 210, 100 190 C110 170, 95 150, 80 140"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="1.2"
            fill="none"
          />
          <ellipse cx="45" cy="38" rx="18" ry="28" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" fill="none" />
        </svg>

        {/* ── LEFT CONTENT ────────────────────── */}
        <div className={styles.leftContent}>

          {/* Decorative Background Quote Watermark */}
          <div className={styles.quoteWatermark} aria-hidden="true">“</div>

          {/* Eyebrow */}
          <div ref={eyebrowRef} className={styles.eyebrow} style={{ opacity: 0 }}>
            <span className={styles.eyebrowIcon}>
              <IconFlower size={16} color="#7C3AED" />
            </span>
            MEET THE FOUNDER
          </div>

          {/* Headline */}
          <h2 ref={headlineRef} className={styles.headline} style={{ opacity: 0 }}>
            It started
            <br />
            with
            <br />
            <span className={styles.headlineHighlight}>
              one question.
              <span ref={heartRef} className={styles.heartDeco} style={{ opacity: 0 }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </span>
            </span>
          </h2>

          {/* Founder Info */}
          <div className={styles.founderMetaWrap}>
            <h3 ref={nameRef} className={styles.founderName} style={{ opacity: 0 }}>
              Dhivya Parthiban
            </h3>
            <p ref={roleRef} className={styles.founderRole} style={{ opacity: 0 }}>
              Founder, <span className={styles.founderRoleHighlight}>Yagna</span>
            </p>
          </div>

          {/* Credentials Badges Row */}
          <div ref={credRef} className={styles.credBadgesRow} style={{ opacity: 0 }}>
            <span className={styles.credBadge}>
              <IconFlower size={12} color="#7C3AED" /> Childbirth & Parenting Educator
            </span>
            <span className={styles.credBadge}>
              <IconFlower size={12} color="#7C3AED" /> 8+ Years Experience
            </span>
          </div>

          {/* 3-Line Founder Bio Description with Interactive Hover Tooltips */}
          <p ref={bioRef} className={styles.founderBio} style={{ opacity: 0 }}>
            Driven by a deep passion for{' '}
            <span className={styles.interactiveTag} data-tooltip="Holistic care for physical & emotional health">
              maternal wellbeing
            </span>
            , Dhivya empowers expecting parents through{' '}
            <span className={styles.interactiveTag} data-tooltip="Scientifically verified obstetric guidance">
              evidence-based childbirth education
            </span>
            , holistic guidance, and compassionate{' '}
            <span className={styles.interactiveTag} data-tooltip="24/7 continuous expert support hotline">
              24/7 support
            </span>{' '}
            across every stage of motherhood.
          </p>
        </div>

        {/* ── RIGHT PORTRAIT ──────────────── */}
        <div className={styles.rightPortrait}>
          <div ref={portraitRef} className={styles.portraitContainer} style={{ opacity: 0 }}>
            <img
              src="/assets/founder2.png"
              alt="Dhivya Parthiban — Founder of Yagna"
              className={styles.portraitImg}
              loading="eager"
            />
            <div ref={portraitGlowRef} className={styles.portraitGlow} />
          </div>
        </div>
      </div>
    </section>
  );
}
