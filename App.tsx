
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import About from './components/About';
import Features from './components/Features';
import Trust from './components/Trust';
import Targeting from './components/Targeting';
import Genres from './components/Genres';
import HowToStart from './components/HowToStart';
import Faq from './components/Faq';
import Company from './components/Company';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import CompanyPage from './pages/CompanyPage';
import VisionPage from './pages/VisionPage';
import GuidePage from './pages/GuidePage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import TopActionHeader from './components/TopActionHeader';

type View = 'home' | 'company' | 'vision' | 'guide' | 'contact' | 'terms' | 'privacy';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState<View>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);

    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const scanElements = () => {
      const elements = document.querySelectorAll('.fade-in-up');
      elements.forEach(el => observer.observe(el));
    };

    const scanTimer = setTimeout(scanElements, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scanTimer);
      observer.disconnect();
    };
  }, [currentView]);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const navigateTo = (view: View) => {
    if (view === currentView) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }
    setIsTransitioning(true);
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      setCurrentView(view);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 150);
    }, 450);
  };

  const goContact = () => navigateTo('contact');

  return (
    <div className="relative min-h-screen">
      <div className="fixed top-0 left-0 w-full h-[3px] bg-black z-[100]">
        <div
          className="h-full bg-[var(--blue)] transition-all duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        ></div>
      </div>

      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at center, #2563EB 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      ></div>

      <div
        className={`fixed inset-0 z-[9998] bg-[var(--blue)] transition-transform duration-[400ms] ease-[cubic-bezier(0.23,1,0.32,1)] pointer-events-none flex flex-col items-center justify-center ${
          isTransitioning ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="absolute inset-0 bg-black/5 opacity-50"></div>
        <div className={`transition-all duration-300 transform flex flex-col items-center ${isTransitioning ? 'opacity-100 scale-100 delay-150' : 'opacity-0 scale-95'}`}>
           <div className="heading-brutal text-white text-[12vw] md:text-[10vw] italic tracking-tighter drop-shadow-[8px_8px_0px_rgba(0,0,0,0.2)]">
             G2<span className="text-black">.</span>
           </div>
        </div>
      </div>

      <TopActionHeader onAdvertiserClick={goContact} />
      <Navbar onJoinClick={openModal} onNavigate={navigateTo} currentView={currentView} />

      <main className={`${isTransitioning ? 'opacity-0' : 'opacity-100'} transition-opacity duration-200 relative z-10`}>
        {currentView === 'home' ? (
          <>
            <Hero onAdvertiserClick={goContact} />
            <TrustBar />
            <About />
            <Targeting onAdvertiserClick={goContact} />
            <Genres />
            <Features />
            <Trust />
            <HowToStart />
            <Faq onAdvertiserClick={goContact} />
            <Company />
          </>
        ) : currentView === 'company' ? (
          <CompanyPage />
        ) : currentView === 'vision' ? (
          <VisionPage />
        ) : currentView === 'contact' ? (
          <ContactPage onNavigate={navigateTo} />
        ) : currentView === 'terms' ? (
          <TermsPage />
        ) : currentView === 'privacy' ? (
          <PrivacyPage />
        ) : (
          <GuidePage />
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <ContactModal isOpen={isModalOpen} onClose={closeModal} onNavigate={navigateTo} />
    </div>
  );
};

export default App;
