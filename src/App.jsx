/* ═══════════════════════════════════════════════════
   App.jsx — Yagna Application Root with Subpage Routing
   ═══════════════════════════════════════════════════ */

import { useState } from 'react';
import SplashScreen from './components/SplashScreen/SplashScreen';
import Hero from './components/Hero/Hero';
import DuplicateHero from './components/DuplicateHero/DuplicateHero';
import Journey from './components/Journey/Journey';
import WhyYagna from './components/WhyYagna/WhyYagna';
import FounderStory from './components/FounderStory/FounderStory';
import Programs from './components/Programs/Programs';
import Products from './components/Products/Products';
import Testimonials from './components/Testimonials/Testimonials';
import Faq from './components/Faq/Faq';
import Footer from './components/Footer/Footer';
import AboutPage from './components/AboutPage/AboutPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [showSplash, setShowSplash] = useState(true);

  if (currentPage === 'about') {
    return <AboutPage onBack={() => setCurrentPage('home')} />;
  }

  return (
    <>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      <main style={{ opacity: showSplash ? 1 : 1 }}>
        <Hero />
        <DuplicateHero />
        <Journey />
        <WhyYagna onReadMore={() => setCurrentPage('about')} />
        <FounderStory onReadMore={() => setCurrentPage('about')} />
        <Programs onReadMore={() => setCurrentPage('about')} />
        <Products onReadMore={() => setCurrentPage('about')} />
        <Testimonials onReadMore={() => setCurrentPage('about')} />
        <Faq onContactClick={() => setCurrentPage('about')} />
        <Footer onNavigate={() => setCurrentPage('home')} />
      </main>
    </>
  );
}
