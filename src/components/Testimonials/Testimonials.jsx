/* ═══════════════════════════════════════════════════
   Testimonials.jsx — Section 6 Testimonials
   3D Carousel with active center highlight, verified badges,
   heart dividers, online badges, interactive dots,
   bottom story CTA and trust ribbon.
   Replaced all emojis with clean, elegant vector SVG icons.
   ═══════════════════════════════════════════════════ */

import { useState, useEffect, useRef } from 'react';
import styles from './Testimonials.module.css';
import { createTestimonialsAnimations } from './testimonialsAnimations';
import { IconFlower } from '../common/Icons';

/* ── Testimonials Data ──────────────────────────── */
const TESTIMONIALS_DATA = [
  {
    id: 1,
    name: 'Priya V.',
    program: 'Childbirth Preparation Program',
    avatarType: 'initials',
    initials: 'PV',
    quote: 'The childbirth preparation sessions gave me so much confidence. I felt calm, prepared and truly supported.',
    verified: true,
    online: true,
  },
  {
    id: 2,
    name: 'Rohit S.',
    program: 'Husband Session',
    avatarType: 'image',
    image: '/assets/testimonial-rohit.png',
    quote: 'The Husband Session helped me understand my partner better. Now we handle everything together as a team.',
    verified: true,
    online: true,
  },
  {
    id: 3,
    name: 'Megha R.',
    program: 'Lactation Support Program',
    avatarType: 'image',
    image: '/assets/testimonial-megha.png',
    quote: 'The lactation support I received was a blessing. It made my breastfeeding journey smooth and stress-free.',
    verified: true,
    online: true,
  },
  {
    id: 4,
    name: 'Ananya & Karthik M.',
    program: 'Newborn & Postnatal Care',
    avatarType: 'initials',
    initials: 'AK',
    quote: 'Having expert medical and emotional guidance at 2 AM gave us absolute peace of mind. Truly life-changing!',
    verified: true,
    online: true,
  },
  {
    id: 5,
    name: 'Deepika P.',
    program: 'Wellness & Yoga Beyond',
    avatarType: 'initials',
    initials: 'DP',
    quote: 'The post-partum recovery exercises and mental wellness circles helped me reclaim my health with joy.',
    verified: true,
    online: true,
  },
];

/* ── Helper SVG Heart Icon ───────────────────────── */
const HeartOutlineIcon = ({ size = 16, color = '#E85B6B' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.78-8.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const HeartSolidIcon = ({ size = 14, color = '#E85B6B' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
);

const ShieldCheckIcon = ({ size = 16, color = '#E85B6B' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="M9 12l2 2 4-4"/>
  </svg>
);

export default function Testimonials({ onShareStory, onReadMore }) {
  // Rohit S. (index 1) is active by default to match the artwork layout!
  const [activeIndex, setActiveIndex] = useState(1);
  const [expandedCardId, setExpandedCardId] = useState(null);

  /* Animation Refs */
  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const carouselRef = useRef(null);
  const ctaBarRef = useRef(null);
  const trustRibbonRef = useRef(null);

  const total = TESTIMONIALS_DATA.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  /* ── Cursor Drag & Touch Swipe Handler ── */
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragDistance = useRef(0);

  const handleDragStart = (clientX) => {
    setIsDragging(true);
    dragStartX.current = clientX;
    dragDistance.current = 0;
  };

  const handleDragMove = (clientX) => {
    if (!isDragging) return;
    dragDistance.current = clientX - dragStartX.current;
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    if (dragDistance.current < -40) {
      handleNext();
    } else if (dragDistance.current > 40) {
      handlePrev();
    }
    dragDistance.current = 0;
  };

  const onMouseDown = (e) => handleDragStart(e.clientX);
  const onMouseMove = (e) => handleDragMove(e.clientX);
  const onMouseUp = () => handleDragEnd();
  const onMouseLeave = () => handleDragEnd();

  const onTouchStart = (e) => handleDragStart(e.touches[0].clientX);
  const onTouchMove = (e) => handleDragMove(e.touches[0].clientX);
  const onTouchEnd = () => handleDragEnd();

  /* Initialize GSAP Entrance Animations */
  useEffect(() => {
    const timer = setTimeout(() => {
      const cleanup = createTestimonialsAnimations({
        section: sectionRef.current,
        eyebrow: eyebrowRef.current,
        title: titleRef.current,
        subtitle: subtitleRef.current,
        carousel: carouselRef.current,
        ctaBar: ctaBarRef.current,
        trustRibbon: trustRibbonRef.current,
      });
      return cleanup;
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  /* Get position relative to active slide: -1 (left), 0 (center active), 1 (right) */
  const getCardPosition = (index) => {
    let diff = index - activeIndex;
    if (diff < -Math.floor(total / 2)) diff += total;
    if (diff > Math.floor(total / 2)) diff -= total;
    return diff;
  };

  return (
    <section ref={sectionRef} className={styles.testimonialsSection} id="testimonials">

      {/* Background Floral Accents */}
      <div className={styles.bgLeafLeft} />
      <div className={styles.bgLeafRight} />

      {/* Floating Outline Hearts */}
      <div className={`${styles.floatingHeart} ${styles.heartPos1}`}>
        <HeartOutlineIcon size={24} color="rgba(240, 106, 120, 0.35)" />
      </div>
      <div className={`${styles.floatingHeart} ${styles.heartPos2}`}>
        <HeartOutlineIcon size={28} color="rgba(240, 106, 120, 0.35)" />
      </div>

      {/* ── Section Header ─────────────────────────── */}
      <div className={styles.headerWrap}>

        {/* Eyebrow */}
        <div ref={eyebrowRef} className={styles.eyebrow} style={{ opacity: 0 }}>
          <IconFlower size={14} color="#7C3AED" />
          TESTIMONIALS
          <IconFlower size={14} color="#7C3AED" />
        </div>

        {/* Main Title */}
        <h2 ref={titleRef} className={styles.title} style={{ opacity: 0 }}>
          REAL FAMILIES,<br />
          <span className={styles.titleHighlight}>
            REAL EXPERIENCES <span className={styles.titleHeart}><HeartOutlineIcon size={28} color="#7C3AED" /></span>
          </span>
        </h2>

        {/* Subtitle */}
        <p ref={subtitleRef} className={styles.subtitle} style={{ opacity: 0 }}>
          In their own words.
        </p>

        {/* Divider Emblem */}
        <div className={styles.dividerWrap}>
          <div className={styles.dividerLine} />
          <span className={styles.dividerIcon}>
            <svg width="22" height="22" viewBox="0 0 32 32" fill="none" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 5c-3 4.5-4.5 9-4.5 13.5 0 2.5 2 4.5 4.5 4.5 2.5 0 4.5-2 4.5-4.5C20.5 14 19 9.5 16 5z" />
              <path d="M16 23c-4.5-.8-8.5-4.5-9.5-9.5 0 4.8 3.5 9.5 9.5 9.5z" />
              <path d="M16 23c4.5-.8 8.5-4.5 9.5-9.5 0 4.8-3.5 9.5-9.5 9.5z" />
            </svg>
          </span>
          <div className={styles.dividerLine} />
        </div>
      </div>

      {/* ── 3D Cards Carousel (Drag with Cursor & Touch Swipe Enabled) ── */}
      <div
        ref={carouselRef}
        className={`${styles.carouselContainer} ${isDragging ? styles.isDragging : ''}`}
        style={{ opacity: 0 }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseLeave}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >

        {/* Cards Stage */}
        <div className={styles.cardsStage}>
          {TESTIMONIALS_DATA.map((item, index) => {
            const pos = getCardPosition(index);

            // Determine visibility: show pos === -2, -1, 0, 1, 2
            const isVisible = Math.abs(pos) <= 2;

            let cardClass = styles.cardHidden;
            if (pos === 0) cardClass = styles.cardActive;
            else if (pos === -1) cardClass = styles.cardLeft;
            else if (pos === 1) cardClass = styles.cardRight;
            else if (pos === -2) cardClass = styles.cardFarLeft;
            else if (pos === 2) cardClass = styles.cardFarRight;

            if (!isVisible) return null;

            return (
              <div
                key={item.id}
                className={`${styles.card} ${cardClass}`}
                onClick={() => setActiveIndex(index)}
              >
                {/* Quote Icon Badge */}
                {pos === 0 ? (
                  /* Center Active Card Large Quote Badge */
                  <div className={styles.quoteBadgeActive}>
                    <span>“</span>
                  </div>
                ) : (
                  /* Side Card Quote Mark */
                  <span className={styles.quoteMarkSide}>“</span>
                )}

                {/* Verified Badge */}
                {item.verified && (
                  <div className={styles.verifiedBadge}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                    <span>Verified</span>
                  </div>
                )}

                {/* Testimonial Quote Text (Clamped to 2 lines by default) */}
                <p className={`${styles.quoteText} ${expandedCardId === item.id ? styles.quoteTextExpanded : ''}`}>
                  {item.quote}
                </p>

                {/* View More / View Less Toggle Button */}
                <button
                  className={styles.viewMoreBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    setExpandedCardId((prev) => (prev === item.id ? null : item.id));
                  }}
                >
                  {expandedCardId === item.id ? 'View Less' : 'View More'}
                </button>

                {/* Heart Divider Line */}
                <div className={styles.heartDividerLine}>
                  <span className={styles.dividerHeart}><HeartOutlineIcon size={12} color="#E85B6B" /></span>
                </div>

                {/* Profile Footer Row */}
                <div className={styles.profileRow}>
                  {/* Avatar */}
                  <div className={styles.avatarWrap}>
                    {item.avatarType === 'image' ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className={styles.avatarImg}
                      />
                    ) : (
                      <div className={styles.avatarInitials}>
                        {item.initials}
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className={styles.profileInfo}>
                    <h3 className={styles.profileName}>{item.name}</h3>
                    <span className={styles.programTag}>{item.program}</span>
                  </div>
                </div>

                {/* Corner Bouquet Watermark Accent */}
                <img
                  src="/assets/bouquet.png"
                  alt=""
                  className={styles.cardBouquetWatermark}
                />

                {/* Card Corner Flower Watermark Icon */}
                <div className={styles.cardFlowerWatermark}>
                  <IconFlower size={24} color="#408550" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Pagination Dots ────────────────────────── */}
      <div className={styles.dotsWrap}>
        {TESTIMONIALS_DATA.map((_, idx) => (
          <button
            key={idx}
            className={`${styles.dot} ${idx === activeIndex ? styles.dotActive : ''}`}
            onClick={() => setActiveIndex(idx)}
            aria-label={`Go to testimonial ${idx + 1}`}
          />
        ))}
      </div>

      {/* ── Bottom Action CTA Bar ───────────────────── */}
      <div ref={ctaBarRef} className={styles.bottomCtaBar} style={{ opacity: 0 }}>
        {/* Left Primary Action */}
        <button
          className={styles.btnReadMore}
          onClick={() => {
            if (onReadMore) onReadMore();
          }}
        >
          <span>Read More Stories</span>
          <div className={styles.btnArrowCircle}>→</div>
        </button>

        {/* Vertical Divider */}
        <div className={styles.ctaVerticalDivider} />

        {/* Right Secondary Link */}
        <div
          className={styles.shareWrap}
          onClick={() => {
            if (onShareStory) onShareStory();
          }}
        >
          <div className={styles.shareTitleRow}>
            <span className={styles.shareTitle}>Share Your Story</span>
            <span className={styles.shareHeart}><HeartOutlineIcon size={16} color="#7C3AED" /></span>
          </div>
          <span className={styles.shareSubtext}>We'd love to hear from you!</span>
        </div>
      </div>

    </section>
  );
}
