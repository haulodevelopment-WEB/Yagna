/* ═══════════════════════════════════════════════════
   AboutPage.jsx — Full YAGNA Brand & Institute Details Subpage
   Using attractive SVG vector icons instead of system emojis
   ═══════════════════════════════════════════════════ */

import { useEffect } from 'react';
import styles from './AboutPage.module.css';
import {
  IconHospital,
  IconInternet,
  IconFamily,
  IconSparkles,
  IconFlower,
  IconHeart,
  IconVision,
  IconMission,
  IconShield,
  IconInfinity,
  IconChat,
} from '../common/Icons';

export default function AboutPage({ onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className={styles.aboutContainer}>
      {/* Top Floating Glass Header Navigation */}
      <header className={styles.topNav}>
        <div className={styles.navInner}>
          <div className={styles.brandBox} onClick={onBack}>
            <img src="/assets/logo 2.png" alt="Yagna Logo" className={styles.navLogoImg} />
            <span className={styles.brandTitle}>YAGNA</span>
          </div>

          <span className={styles.navSubTag}>
            <IconFlower size={13} color="#FFA08F" /> PREGNANCY EDUCATION & PARENTING INSTITUTE <IconFlower size={13} color="#FFA08F" />
          </span>

          <button className={styles.backBtn} onClick={onBack}>
            <span className={styles.backArrow}>←</span> Back to Home
          </button>
        </div>
      </header>

      {/* Hero Section — Brand Story */}
      <section className={styles.storyHero}>
        <div className={styles.ambientGlow1} />
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <IconFlower size={14} color="#C94A38" />
            <span>FOUNDED BY MRS. DHIVYA PARTHIBAN • 8+ YEARS EXPERIENCE</span>
          </div>

          <h1 className={styles.heroTitle}>
            Every Family Deserves to Feel <span className={styles.highlightText}>Ready</span>,
            <br />
            Not Overwhelmed.
          </h1>

          <p className={styles.heroSubhead}>
            Yagna was built on a simple belief — that informed parents raise confident children.
          </p>

          <div className={styles.heroStoryBox}>
            <p className={styles.storyPara}>
              Pregnancy changes everything, long before the baby arrives. It brings joy, and it brings questions — hundreds of them, arriving at odd hours, with no one certain source to answer them.
            </p>
            <p className={styles.storyPara}>
              Yagna began with one mother’s decision to close that gap. What started as a few honest conversations with expecting mothers has grown into a structured institute that walks alongside families — from the first trimester to the first year of parenting, and beyond.
            </p>
            <p className={styles.storyHighlight}>
              “We are not a class you attend once and forget. Yagna is a companion through one of life’s most significant transitions, built on medical accuracy, real experience, and genuine care.”
            </p>
          </div>
        </div>
      </section>

      {/* Why Yagna Exists (The Gap in Care) */}
      <section className={styles.whyExistsSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>
            <IconFlower size={13} color="#E55B49" /> WHY YAGNA EXISTS <IconFlower size={13} color="#E55B49" />
          </span>
          <h2 className={styles.sectionTitle}>Because preparation shouldn’t be left to chance.</h2>
          <p className={styles.sectionSub}>Most parents piece together information from forums, relatives, and guesswork. We built something better.</p>
        </div>

        <div className={styles.gapGrid}>
          <div className={styles.gapCard}>
            <span className={styles.gapIcon}><IconHospital size={32} color="#E55B49" /></span>
            <h3 className={styles.gapTitle}>The Hospital</h3>
            <p className={styles.gapDesc}>Prepares you medically, but consultation time is limited for in-between questions.</p>
          </div>

          <div className={styles.gapCard}>
            <span className={styles.gapIcon}><IconInternet size={32} color="#3B82F6" /></span>
            <h3 className={styles.gapTitle}>The Internet</h3>
            <p className={styles.gapDesc}>Overwhelms you with contradictions, fear-based stories, and unverified forums.</p>
          </div>

          <div className={styles.gapCard}>
            <span className={styles.gapIcon}><IconFamily size={32} color="#E55B49" /></span>
            <h3 className={styles.gapTitle}>Family Advice</h3>
            <p className={styles.gapDesc}>Well-meant, but often outdated or conflicting across generations.</p>
          </div>
        </div>

        <div className={styles.bridgeRibbon}>
          <span className={styles.bridgeSparkle}><IconSparkles size={24} color="#E55B49" /></span>
          <p className={styles.bridgeText}>
            <strong>Yagna exists to fill that space</strong> — with structured, current, judgment-free education that prepares the whole family for what pregnancy, birth, and early parenting actually involve.
          </p>
        </div>
      </section>

      {/* Vision & Mission Side-by-Side */}
      <section className={styles.visionMissionSection}>
        <div className={styles.dualCardGrid}>
          {/* Vision */}
          <div className={styles.vmCard}>
            <div className={styles.vmIconBox}><IconVision size={28} color="#E55B49" /></div>
            <span className={styles.vmTag}>OUR VISION</span>
            <h3 className={styles.vmTitle}>A world where no parent feels unprepared.</h3>
            <p className={styles.vmDesc}>
              We see a future where every expecting family — regardless of background or birth setting — has access to clear, medically sound guidance. Where fathers are as prepared as mothers, and grandparents are included, not sidelined.
            </p>
          </div>

          {/* Mission */}
          <div className={styles.vmCard}>
            <div className={styles.vmIconBox}><IconMission size={28} color="#E55B49" /></div>
            <span className={styles.vmTag}>OUR MISSION</span>
            <h3 className={styles.vmTitle}>We prepare families for birth, and for the years that follow.</h3>
            <p className={styles.vmDesc}>
              Our mission is to deliver structured, evidence-based education across every stage of the parenting journey — pregnancy, labour, birth, breastfeeding, and early childhood — through expert-led programs available both online and offline.
            </p>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className={styles.philosophySection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>
            <IconFlower size={13} color="#E55B49" /> OUR PHILOSOPHY <IconFlower size={13} color="#E55B49" />
          </span>
          <h2 className={styles.sectionTitle}>We don’t teach at parents. We prepare them.</h2>
          <p className={styles.sectionSub}>Our approach is rooted in evidence, delivered with empathy.</p>
        </div>

        <div className={styles.philosophyGrid}>
          <div className={styles.philoCard}>
            <span className={styles.philoNum}>01</span>
            <h3 className={styles.philoTitle}>Evidence Over Opinion</h3>
            <p className={styles.philoDesc}>Every topic we teach is grounded in current medical and developmental research, not tradition or trend.</p>
          </div>

          <div className={styles.philoCard}>
            <span className={styles.philoNum}>02</span>
            <h3 className={styles.philoTitle}>Family, Not Just Mother</h3>
            <p className={styles.philoDesc}>A prepared partner and an informed grandparent change the entire experience of a new baby at home.</p>
          </div>

          <div className={styles.philoCard}>
            <span className={styles.philoNum}>03</span>
            <h3 className={styles.philoTitle}>Confidence Over Fear</h3>
            <p className={styles.philoDesc}>Most prenatal anxiety comes from not knowing what to expect. We replace uncertainty with plain, fear-free clarity.</p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className={styles.valuesSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>
            <IconFlower size={13} color="#E55B49" /> CORE VALUES <IconFlower size={13} color="#E55B49" />
          </span>
          <h2 className={styles.sectionTitle}>The Principles Behind Every Session</h2>
        </div>

        <div className={styles.valuesGrid}>
          <div className={styles.valItem}>
            <span className={styles.valIcon}><IconShield size={28} color="#E55B49" /></span>
            <h4>Evidence-Based</h4>
            <p>Built on current medical science, updated regularly.</p>
          </div>

          <div className={styles.valItem}>
            <span className={styles.valIcon}><IconHeart size={28} color="#E55B49" /></span>
            <h4>Warmth Without Compromise</h4>
            <p>Gentle and honest, comfort never costs accuracy.</p>
          </div>

          <div className={styles.valItem}>
            <span className={styles.valIcon}><IconFamily size={28} color="#E55B49" /></span>
            <h4>Whole-Family Inclusion</h4>
            <p>Fathers and grandparents welcomed as active participants.</p>
          </div>

          <div className={styles.valItem}>
            <span className={styles.valIcon}><IconChat size={28} color="#E55B49" /></span>
            <h4>Judgment-Free Learning</h4>
            <p>Every question is a good question. No choice is dismissed.</p>
          </div>

          <div className={styles.valItem}>
            <span className={styles.valIcon}><IconInfinity size={28} color="#E55B49" /></span>
            <h4>Continuity of Care</h4>
            <p>Support doesn’t end at birth. We stay present postpartum.</p>
          </div>
        </div>
      </section>

      {/* Meet Founder — Dhivya Parthiban */}
      <section className={styles.founderSection}>
        <div className={styles.founderCard}>
          <div className={styles.founderImageContainer}>
            <img src="/assets/founder.png" alt="Dhivya Parthiban Founder" className={styles.founderImg} />
            <div className={styles.founderBadge}>FOUNDER & EDUCATOR</div>
          </div>

          <div className={styles.founderDetails}>
            <span className={styles.founderTag}>MEET THE FOUNDER</span>
            <h2 className={styles.founderName}>Dhivya Parthiban</h2>
            <p className={styles.founderTitleLine}>Childbirth & Parenting Educator • 8+ Years of Experience</p>

            <p className={styles.founderBio}>
              Dhivya Parthiban did not set out to build an institute. She set out to answer one mother’s question — and then another’s, and another’s. Over eight years, those conversations became structured sessions, a refined curriculum, and ultimately Yagna.
            </p>

            <blockquote className={styles.founderQuote}>
              “My goal was never to create an institute. It was to make sure no mother felt alone in this. The institute is simply what happens when that intention scales.”
            </blockquote>
          </div>
        </div>
      </section>

      {/* Why Choose Yagna — 6 Differentiators */}
      <section className={styles.diffSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>
            <IconFlower size={13} color="#E55B49" /> SYSTEM OF CARE <IconFlower size={13} color="#E55B49" />
          </span>
          <h2 className={styles.sectionTitle}>Not Just Classes. A Complete System of Care.</h2>
        </div>

        <div className={styles.diffGrid}>
          <div className={styles.diffCard}>
            <span className={styles.diffNum}>1</span>
            <h4>Founder-Led, Not Franchised</h4>
            <p>Direct experience led personally by Dhivya Parthiban.</p>
          </div>
          <div className={styles.diffCard}>
            <span className={styles.diffNum}>2</span>
            <h4>Whole-Family Format</h4>
            <p>Dedicated sessions for husbands and grandparents.</p>
          </div>
          <div className={styles.diffCard}>
            <span className={styles.diffNum}>3</span>
            <h4>Online & Offline Options</h4>
            <p>Learn from home or in-person without compromise.</p>
          </div>
          <div className={styles.diffCard}>
            <span className={styles.diffNum}>4</span>
            <h4>Evidence-Based Curriculum</h4>
            <p>Reviewed against current medical guidelines.</p>
          </div>
          <div className={styles.diffCard}>
            <span className={styles.diffNum}>5</span>
            <h4>Continuity Beyond Birth</h4>
            <p>Ongoing support through newborn & toddler growth.</p>
          </div>
          <div className={styles.diffCard}>
            <span className={styles.diffNum}>6</span>
            <h4>20 Structured Programs</h4>
            <p>A complete curriculum covering every milestone.</p>
          </div>
        </div>
      </section>

      {/* Closing CTA Footer Banner */}
      <footer className={styles.bottomBanner}>
        <h2 className={styles.bannerHeadline}>Ready to Feel Prepared?</h2>
        <p className={styles.bannerSub}>Explore our programs or speak with our team about where to start.</p>

        <div className={styles.bannerActions}>
          <button className={styles.primaryCta} onClick={onBack}>
            Begin Your Journey
          </button>
          <button className={styles.secondaryCta} onClick={onBack}>
            ← Return to Main Page
          </button>
        </div>
      </footer>
    </div>
  );
}
