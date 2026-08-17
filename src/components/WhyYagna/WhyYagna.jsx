/* ═══════════════════════════════════════════════════
   WhyYagna.jsx — Full Kinetic Editorial (Mushroom-Style)
   Per-letter GSAP stagger + GSAP scroll-snap
   ═══════════════════════════════════════════════════ */

import { useEffect, useRef, useCallback } from 'react';
import styles from './WhyYagna.module.css';
import { createWhyYagnaSequence } from './whyYagnaAnimations';
import { IconFlower, IconHeart } from '../common/Icons';

/* ── Per-Letter Split Title ────────────────────────── */
function SplitTitle({ text, className }) {
  return (
    <div className={className}>
      {text.split('').map((char, i) => (
        <span key={i} data-letter={i} style={{ display: 'inline-block' }}>
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </div>
  );
}

function splitTitleIntoLetters(text) {
  return text.split('').map((char, i) => (
    <span
      key={i}
      data-letter="true"
      style={{ display: char === ' ' ? 'inline' : 'inline-block', whiteSpace: 'pre' }}
    >
      {char}
    </span>
  ));
}

/* ── Chapter Data ───────────────────────────────────── */
const CHAPTERS = [
  {
    id: 'internet',
    bigLines: ['THE', 'INTERNET'],
    displayTitle: 'The Internet',
    badge: '01 / ONLINE ADVICE',
    desc: 'Searching symptoms online floods you with contradictory articles and alarming worst-case stories that spike anxiety.',
    highlights: [
      'Overwhelming & conflicting medical advice',
      'Unverified forums creating unnecessary panic & fear',
      'Generic results lack context for your trimester',
    ],
    drawback: "Online algorithms don't know your personal history, daily vitals, or exact pregnancy stage.",
    pills: ['Info Overload', 'Zero Personalization', 'Causes Anxiety'],
    img: '/assets/card1-sec3.png',
    sceneClass: 'sceneInternet',
  },
  {
    id: 'hospital',
    bigLines: ['THE', 'HOSPITAL'],
    displayTitle: 'The Hospital',
    badge: '02 / MEDICAL CARE',
    desc: 'Clinical checkups are vital, but brief doctor visits leave little time for everyday questions and emotional concerns.',
    highlights: [
      'Short 10–15 minute consultation slots',
      'Primary focus remains on clinical lab checkups',
      'Limited time for daily lifestyle & coping questions',
    ],
    drawback: 'Hospitals handle clinical care — leaving a gap for continuous daily guidance between appointments.',
    pills: ['Rushed Visits', 'Clinical Focus Only', 'Unanswered Doubts'],
    img: '/assets/card2-sec3.png',
    sceneClass: 'sceneHospital',
  },
  {
    id: 'family',
    bigLines: ['THE', 'FAMILY'],
    displayTitle: 'The Family',
    badge: '03 / OPINIONS',
    desc: 'Relatives share advice with love, but outdated myths and conflicting generational opinions cause doubt and stress.',
    highlights: [
      'Generational gap in medical practices & newborn care',
      'Conflicting advice from relatives & peers',
      'Well-meaning traditions without evidence-based backing',
    ],
    drawback: 'Well-intentioned opinions often contradict modern obstetric guidelines, creating guilt and confusion.',
    pills: ['Outdated Myths', 'Conflicting Opinions', 'Generational Gap'],
    img: '/assets/card3-sec3.png',
    sceneClass: 'sceneFamily',
  },
];

/* ── Component ─────────────────────────────────────── */
export default function WhyYagna({ onReadMore }) {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const sceneRefs = useRef([]);
  const yagnaSceneRef = useRef(null);
  const calloutRef = useRef(null);

  const setSceneRef = useCallback((el, idx) => {
    sceneRefs.current[idx] = el;
  }, []);

  useEffect(() => {
    sceneRefs.current[3] = yagnaSceneRef.current;
  }, []);

  useEffect(() => {
    let cleanupFn;
    const timer = setTimeout(() => {
      cleanupFn = createWhyYagnaSequence({
        sectionRef: sectionRef.current,
        headerRef: headerRef.current,
        sceneRefs: [
          sceneRefs.current[0],
          sceneRefs.current[1],
          sceneRefs.current[2],
          yagnaSceneRef.current,
        ].filter(Boolean),
        calloutRef: calloutRef.current,
      });
    }, 200);

    return () => {
      clearTimeout(timer);
      if (typeof cleanupFn === 'function') {
        cleanupFn();
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.whySection} id="why-yagna">

      {/* ── Section Header ── */}
      <div ref={headerRef} className={styles.sectionHeader}>
        <div className={styles.eyebrowTag}>
          <IconFlower size={13} color="#C8A2C8" />
          <span>WHY YAGNA?</span>
          <IconFlower size={13} color="#C8A2C8" />
        </div>
        <h2 className={styles.sectionHeadline}>
          <span className={styles.headlineDark}>WHY EVERY PARENT</span>
          <br />
          <span className={styles.headlinePink}>
            NEEDS A GUIDE <IconHeart size={20} color="#6B46C1" />
          </span>
        </h2>
        <p className={styles.sectionSubtitle}>
          Pregnancy brings countless questions.{' '}
          <span className={styles.subHighlight}>Yagna</span> brings clarity.
        </p>
      </div>

      {/* ── Interactive Chapter Navigation Tab Bar ── */}
      <div className={styles.chapterTabBar}>
        <div className={styles.chapterTabList}>
          {[
            { num: '01', title: 'ONLINE ADVICE' },
            { num: '02', title: 'MEDICAL CARE' },
            { num: '03', title: 'FAMILY OPINIONS' },
            { num: '04', title: 'YAGNA SOLUTION' }
          ].map((tab, i) => (
            <div
              key={i}
              data-chapter-tab={i}
              className={styles.chapterTabItem}
            >
              <span className={styles.tabNum}>{tab.num}</span>
              <span className={styles.tabTitle}>{tab.title}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Kinetic Scenes Container ── */}
      <div className={styles.scenesWrap}>

        {/* Chapters 1 – 3 */}
        {CHAPTERS.map((chap, idx) => (
          <div
            key={chap.id}
            ref={(el) => setSceneRef(el, idx)}
            className={`${styles.scene} ${styles[chap.sceneClass]}`}
          >
            {/* Ghost Background Chapter Number Accent */}
            <div className={styles.giantTitleWrap} aria-hidden="true">
              <span className={styles.giantTitle}>0{idx + 1}</span>
            </div>

            {/* LEFT COLUMN: Title & Core Description */}
            <div className={styles.leftCol} data-copy="true">
              <span className={styles.chapterBadge} data-copy-line="badge">
                <IconFlower size={10} color="#7C3AED" /> {chap.badge}
              </span>
              <h3 className={styles.copyTitle} data-copy-line="title">
                {splitTitleIntoLetters(chap.displayTitle)}
              </h3>
              <p className={styles.copyDesc} data-copy-line="desc">
                {chap.desc}
              </p>
              <ul className={styles.copyList} data-copy-line="list">
                {chap.highlights.map((h, i) => (
                  <li key={i}>
                    <span className={styles.copyBulletCircle}>✓</span> {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* CENTER COLUMN: Center Levitating Artwork */}
            <div className={styles.centerCol}>
              <div className={styles.studioStage}>
                <img
                  src={chap.img}
                  alt={chap.displayTitle}
                  className={styles.floatImage}
                  data-image="true"
                  loading="eager"
                />
              </div>
            </div>

            {/* RIGHT COLUMN: Drawback Box & Tag Pills */}
            <div className={styles.rightCol}>
              <div className={styles.drawbackBlock} data-copy-line="drawback">
                <span className={styles.drawbackLabel}>⚠ The Real Drawback</span>
                <p>{chap.drawback}</p>
              </div>
              <div className={styles.pillsRow} data-copy-line="pills">
                {chap.pills.map((p, i) => (
                  <span key={i} className={styles.pill}>{p}</span>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Chapter 4: YAGNA */}
        <div
          ref={yagnaSceneRef}
          className={`${styles.scene} ${styles.sceneYagna}`}
        >
          {/* Ghost Background Number Accent */}
          <div className={styles.giantTitleWrap} aria-hidden="true">
            <span className={`${styles.giantTitle} ${styles.giantTitlePurple}`}>04</span>
          </div>

          {/* LEFT COLUMN */}
          <div className={styles.leftCol} data-copy="true">
            <span className={styles.chapterBadge} data-copy-line="badge">
              <IconFlower size={10} color="#7C3AED" /> 04 / YOUR TRUSTED GUIDE
            </span>
            <h3
              className={`${styles.copyTitle} ${styles.purpleCopyTitle}`}
              data-copy-line="title"
            >
              {splitTitleIntoLetters('YAGNA')}
            </h3>
            <p className={styles.copyDesc} data-copy-line="desc">
              One trusted guide for <strong>every stage</strong> of motherhood —
              24/7, evidence-based, and deeply personal.
            </p>
            <div className={styles.yagnaPoints} data-copy-line="points">
              {[
                'Dedicated 1-on-1 expert medical guidance',
                '24/7 continuous support through all trimesters',
                'Evidence-based facts + compassionate care',
              ].map((pt, i) => (
                <div key={i} className={styles.yagnaPoint}>
                  <span className={styles.yagnaCheck}>✓</span> {pt}
                </div>
              ))}
            </div>
          </div>

          {/* CENTER COLUMN */}
          <div className={styles.centerCol}>
            <div className={styles.studioStage}>
              <img
                src="/assets/bouquet.png"
                alt="Yagna Bouquet"
                className={`${styles.floatImage} ${styles.floatImageBouquet}`}
                data-image="true"
                loading="eager"
              />
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className={styles.rightCol}>
            <div className={styles.pillsRow} data-copy-line="pills">
              <span className={styles.pill}>1-on-1 Guide</span>
              <span className={styles.pill}>24/7 Care</span>
              <span className={styles.pill}>Evidence Based</span>
            </div>
            <button
              className={styles.yagnaCtaBtn}
              onClick={() => onReadMore?.()}
              data-copy-line="cta"
            >
              Begin Your Journey →
            </button>
          </div>
        </div>

      </div>

      {/* Progress Dots */}
      <div className={styles.progressDots} aria-hidden="true">
        {[...CHAPTERS, { id: 'yagna' }].map((_, i) => (
          <span key={i} className={styles.dot} data-dot={i} />
        ))}
      </div>

      {/* Bottom Callout */}
      <div ref={calloutRef} className={styles.bottomCallout}>
        <div className={styles.calloutText}>
          <IconHeart size={16} color="#6B46C1" />
          Ready to experience a calm, guided pregnancy journey?
        </div>
        <button
          className={styles.calloutBtn}
          onClick={() =>
            document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' })
          }
        >
          Begin Your Journey
        </button>
      </div>

    </section>
  );
}
