/* ═══════════════════════════════════════════════════
   Footer.jsx — YAGNA Official Footer Component
   Newsletter Subscription + 4-Column Footer + Social Links +
   Copyright & Legal Bar. Premium luxury wellness aesthetic.
   ═══════════════════════════════════════════════════ */

import { useState, useRef, useEffect } from 'react';
import styles from './Footer.module.css';
import { createFooterAnimations } from './footerAnimations';
import { IconFlower } from '../common/Icons';

/* ── SVG Social Icons ───────────────────────────── */
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const TelegramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);

const WhatsappIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const MapPinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  /* Animation Refs */
  const footerRef = useRef(null);
  const newsletterRef = useRef(null);
  const columnsRef = useRef(null);
  const bottomBarRef = useRef(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  /* Initialize GSAP Animations */
  useEffect(() => {
    const timer = setTimeout(() => {
      const cleanup = createFooterAnimations({
        footer: footerRef.current,
        newsletter: newsletterRef.current,
        columns: columnsRef.current,
        bottomBar: bottomBarRef.current,
      });
      return cleanup;
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <footer ref={footerRef} className={styles.footerContainer}>

      {/* Decorative Wave Divider at Top */}
      <div className={styles.topWave} />

      {/* ── 1. Newsletter Subscription Card ──────────────── */}
      <div ref={newsletterRef} className={styles.newsletterCard} style={{ opacity: 0 }}>
        <div className={styles.newsletterContent}>

          <div className={styles.eyebrow}>
            <IconFlower size={14} color="#E85B6B" />
            STAY CONNECTED WITH CARE
            <IconFlower size={14} color="#E85B6B" />
          </div>

          <h2 className={styles.newsletterTitle}>
            Join Our Motherhood Circle <span className={styles.titleHeart}>♡</span>
          </h2>

          <p className={styles.newsletterDesc}>
            Receive expert pregnancy tips, lactation guidance, and exclusive wellness resources delivered with care to your inbox.
          </p>

          {subscribed ? (
            <div className={styles.subscribeSuccess}>
              ✨ Thank you for subscribing! Welcome to the Yagna family circle. ♥
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className={styles.subscribeForm}>
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.subscribeInput}
              />
              <button type="submit" className={styles.subscribeBtn}>
                <span>Subscribe</span>
                <span className={styles.btnArrow}>→</span>
              </button>
            </form>
          )}

        </div>

        {/* Ambient Decorative Flowers */}
        <div className={`${styles.decoFlower} ${styles.flowerLeft}`}>🌸</div>
        <div className={`${styles.decoFlower} ${styles.flowerRight}`}>🌸</div>
      </div>

      {/* ── 2. Main 4-Column Footer Grid ─────────────────── */}
      <div ref={columnsRef} className={styles.footerGrid} style={{ opacity: 0 }}>

        {/* Column 1: Brand Info & Mission */}
        <div className={styles.colBrand}>
          <div className={styles.brandLogoWrap}>
            <img
              src="/assets/yagna logo.png"
              alt="YAGNA Logo"
              className={styles.brandLogoImg}
            />
          </div>

          <span className={styles.brandTagline}>YOUR JOURNEY, OUR CARE</span>

          <p className={styles.brandDesc}>
            Supporting mothers and parents with expert pregnancy care, compassionate lactation guidance, and confident parenting every step of the way.
          </p>

          {/* Social Links */}
          <div className={styles.socialRow}>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className={styles.socialIcon} aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="https://telegram.org" target="_blank" rel="noreferrer" className={styles.socialIcon} aria-label="Telegram">
              <TelegramIcon />
            </a>
            <a href="https://whatsapp.com" target="_blank" rel="noreferrer" className={styles.socialIcon} aria-label="WhatsApp">
              <WhatsappIcon />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className={styles.socialIcon} aria-label="YouTube">
              <YoutubeIcon />
            </a>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div className={styles.colNav}>
          <h3 className={styles.colHeader}>Navigation</h3>
          <ul className={styles.linkList}>
            <li><a href="#home" onClick={onNavigate}>Home</a></li>
            <li><a href="#journey" onClick={onNavigate}>Our Journey</a></li>
            <li><a href="#why-yagna" onClick={onNavigate}>Why Yagna</a></li>
            <li><a href="#founder" onClick={onNavigate}>Founder Story</a></li>
            <li><a href="#our-programs" onClick={onNavigate}>Programs</a></li>
            <li><a href="#testimonials" onClick={onNavigate}>Testimonials</a></li>
            <li><a href="#faq" onClick={onNavigate}>FAQs</a></li>
          </ul>
        </div>

        {/* Column 3: Care Programs */}
        <div className={styles.colNav}>
          <h3 className={styles.colHeader}>Programs & Care</h3>
          <ul className={styles.linkList}>
            <li><a href="#our-programs" onClick={onNavigate}>Pregnancy Care</a></li>
            <li><a href="#our-programs" onClick={onNavigate}>Childbirth Preparation</a></li>
            <li><a href="#our-programs" onClick={onNavigate}>Lactation Support</a></li>
            <li><a href="#our-programs" onClick={onNavigate}>Newborn Care</a></li>
            <li><a href="#our-programs" onClick={onNavigate}>Husband & Partner Sessions</a></li>
            <li><a href="#our-programs" onClick={onNavigate}>Postnatal Wellness & Beyond</a></li>
          </ul>
        </div>

        {/* Column 4: Contact & Hours */}
        <div className={styles.colContact}>
          <h3 className={styles.colHeader}>Get in Touch</h3>
          <div className={styles.contactList}>

            <div className={styles.contactItem}>
              <span className={styles.contactIconBadge}><MapPinIcon /></span>
              <span>Coimbatore, Tamil Nadu & Online Worldwide</span>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactIconBadge}><PhoneIcon /></span>
              <a href="tel:+919876543210">+91 98765 43210</a>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactIconBadge}><MailIcon /></span>
              <a href="mailto:care@yagna.life">care@yagna.life</a>
            </div>

            <div className={styles.hoursBadge}>
              <span className={styles.pulseDot} />
              <span>Available 7 Days a Week • 9 AM - 8 PM IST</span>
            </div>

          </div>
        </div>

      </div>

      {/* ── 3. Bottom Bar (Copyright & Legal) ─────────────── */}
      <div ref={bottomBarRef} className={styles.bottomBar} style={{ opacity: 0 }}>
        <div className={styles.bottomContent}>
          <p className={styles.copyrightText}>
            © {new Date().getFullYear()} YAGNA Health & Wellness. All Rights Reserved.
          </p>

          <p className={styles.craftText}>
            Designed & Crafted with <span className={styles.heartCraft}>♥</span> for Mothers Everywhere
          </p>

          <div className={styles.legalLinks}>
            <a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <span className={styles.legalDot}>•</span>
            <a href="#terms" onClick={(e) => e.preventDefault()}>Terms of Service</a>
            <span className={styles.legalDot}>•</span>
            <a href="#medical" onClick={(e) => e.preventDefault()}>Medical Disclaimer</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
