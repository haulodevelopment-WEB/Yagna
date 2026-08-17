/* ═══════════════════════════════════════════════════
   Products.jsx — Section: Our Products
   Redesigned product cards matching Reference Image 2:
   - Soft warm-white card with 36px rounded corners & subtle shadow
   - Image with price cutout notch treatment in top-right (accent colored prices)
   - Clean Title + "Order Now ↗" (underlined) row
   - Accent-tinted tag pills aligned at bottom
   ═══════════════════════════════════════════════════ */

import { useEffect, useRef } from 'react';
import styles from './Products.module.css';
import { createProductsSequence } from './productsAnimations';
import { IconFlower } from '../common/Icons';

/* ── Product Items Data ─────────────────────────── */
const PRODUCTS_DATA = [
  {
    id: 'motherhood-kit',
    cardClass: styles.cardPeach,
    titleClass: styles.titlePeach,
    priceClass: styles.pricePeach,
    title: 'Motherhood Care Kit',
    image: '/assets/product-motherhood-kit.png',
    price: '₹1,299',
    description: 'Formulated with organic botanical oils & soothing herbs for postpartum recovery and care.',
    tags: ['Healing Tea', 'Belly Butter', 'Nipple Balm'],
  },
  {
    id: 'baby-essentials',
    cardClass: styles.cardLavender,
    titleClass: styles.titleLavender,
    priceClass: styles.priceLavender,
    title: 'Newborn Essentials',
    image: '/assets/product-baby-essentials.png',
    price: '₹1,499',
    description: 'Ultra-gentle, pediatrician-approved organic essentials crafted to nourish delicate skin.',
    tags: ['Massage Oil', 'Gentle Wash', 'Swaddle Set'],
  },
  {
    id: 'lactation-brew',
    cardClass: styles.cardSage,
    titleClass: styles.titleSage,
    priceClass: styles.priceSage,
    title: 'Lactation Support Brew',
    image: '/assets/product-lactation-brew.png',
    price: '₹899',
    description: 'Ayurvedic herbal blend designed to naturally support milk flow and replenish energy.',
    tags: ['Herbal Tea', 'Drops', 'Ayurvedic'],
  },
  {
    id: 'comfort-pillow',
    cardClass: styles.cardSky,
    titleClass: styles.titleSky,
    priceClass: styles.priceSky,
    title: 'Comfort Cushion',
    image: '/assets/product-comfort-pillow.png',
    price: '₹1,799',
    description: 'Ergonomically contoured multi-zone support cushion designed to relieve back pressure.',
    tags: ['Ergonomic', 'Body Pillow', 'Maternity'],
  },
];

export default function Products({ onReadMore }) {
  /* Animation Refs */
  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headlineRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardsGridRef = useRef(null);
  const cardRefs = useRef([]);
  const bottomWrapRef = useRef(null);

  /* Initialize GSAP Animations */
  useEffect(() => {
    const timer = setTimeout(() => {
      const cleanup = createProductsSequence({
        section: sectionRef.current,
        eyebrow: eyebrowRef.current,
        headline: headlineRef.current,
        subtitle: subtitleRef.current,
        cardsGrid: cardsGridRef.current,
        cards: cardRefs.current.filter(Boolean),
        bottomWrap: bottomWrapRef.current,
      });
      return cleanup;
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={sectionRef} className={styles.productsSection} id="our-products">

      {/* ── Section Header ─────────────────────────── */}
      <div className={styles.headerWrap}>
        <div ref={eyebrowRef} className={styles.eyebrow} style={{ opacity: 0 }}>
          <IconFlower size={14} color="#A855F7" />
          OUR PRODUCTS
          <IconFlower size={14} color="#A855F7" />
        </div>

        <h2 ref={headlineRef} className={styles.headline} style={{ opacity: 0 }}>
          PURE & ORGANIC CARE FOR
          <span className={styles.headlineHighlight}>MOTHER & BABY WELLNESS</span>
        </h2>

        <div className={styles.dividerWrap}>
          <div className={styles.dividerLine} />
          <span className={styles.dividerIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="1.5">
              <path d="M12 3c-2.5 3-4.5 6-4.5 9 0 3 2 5.5 4.5 7 2.5-1.5 4.5-4 4.5-7 0-3-2-6-4.5-9z" />
              <path d="M12 19c-4-1.5-7-4-8-7 0 4 3 7 8 7z" />
              <path d="M12 19c4-1.5 7-4 8-7 0 4-3 7-8 7z" />
            </svg>
          </span>
          <div className={styles.dividerLine} />
        </div>

        <p ref={subtitleRef} className={styles.subtitle} style={{ opacity: 0 }}>
          Dermatologically tested, pediatrician-approved 100% natural care essentials formulated with love for every stage.
        </p>
      </div>

      {/* ── Cards Container ────────────────────────── */}
      <div className={styles.carouselWrap}>
        <div ref={cardsGridRef} className={styles.cardsGrid}>
          {PRODUCTS_DATA.map((product, idx) => (
            <div
              key={product.id}
              ref={(el) => (cardRefs.current[idx] = el)}
              className={`${styles.card} ${product.cardClass}`}
            >
              {/* ── PART 1: PRODUCT PART ── */}
              <div className={styles.productPart}>
                <img
                  src={product.image}
                  alt={product.title}
                  className={styles.productImg}
                />
              </div>

              {/* ── PART 2: TEXT DETAILS PART ── */}
              <div className={styles.detailsPart}>
                <h3 className={styles.cardTitle}>
                  {product.title}
                </h3>

                {/* Variant/Tag Selectors */}
                <div className={styles.tagsRow}>
                  {product.tags.map((tag, tIdx) => (
                    <span
                      key={tag}
                      className={`${styles.tagPill} ${tIdx === 0 ? styles.tagPillSelected : ''}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Benefit Description */}
                <p className={styles.productDesc}>
                  {product.description}
                </p>

                {/* Bottom Bar: Price Left + Order Now Right */}
                <div className={styles.bottomBar}>
                  <span className={styles.priceTag}>
                    {product.price}
                  </span>
                  <button
                    className={styles.buyNowBtn}
                    onClick={() => {
                      if (onReadMore) onReadMore();
                    }}
                  >
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom Call to Action & Trust Ribbon ───── */}
      <div ref={bottomWrapRef} className={styles.bottomWrap} style={{ opacity: 0 }}>
        <button
          className={styles.viewAllBtn}
          onClick={() => { if (onReadMore) onReadMore(); }}
        >
          Explore All Wellness Products
          <span className={styles.btnArrowCircle}>→</span>
        </button>

        <div className={styles.trustRibbon}>
          <span className={styles.trustHeart}>♥</span>
          Free Express Shipping on Orders Above ₹999 • 100% Safe & Secure Checkout
        </div>
      </div>
    </section>
  );
}
