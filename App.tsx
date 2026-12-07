import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import About from './components/About';
import RewardFlow from './components/RewardFlow';
import DiagnosticChart from './components/DiagnosticChart';
import CtaBanner from './components/CtaBanner';
import Features from './components/Features';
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
import ColumnList from './pages/ColumnList';
import ColumnArticle from './pages/ColumnArticle';
import TopActionHeader from './components/TopActionHeader';
import { useSeo } from './components/Seo';

const HomePage: React.FC<{ onAdvertiserClick: () => void }> = ({ onAdvertiserClick }) => (
  <>
    <Hero onAdvertiserClick={onAdvertiserClick} />
    <TrustBar />
    <About />
    <RewardFlow />
    <Targeting onAdvertiserClick={onAdvertiserClick} />
    <Genres />
    <CtaBanner onAdvertiserClick={onAdvertiserClick} heading="まずは、ここから。" />
    <Features />
    <Faq onAdvertiserClick={onAdvertiserClick} />
    <HowToStart />
    <DiagnosticChart />
    <Company />
    <section className="px-6 md:px-10 mb-32">
      <div className="max-w-7xl mx-auto">
        <Link
          to="/column"
          className="block bg-white neo-border neo-shadow p-8 md:p-10 hover:-translate-y-2 transition-transform duration-300"
        >
          <span className="font-black text-xs tracking-[0.3em] uppercase text-gray-400">G2 Column</span>
          <h2 className="heading-brutal text-2xl md:text-4xl mt-4 mb-4 italic">
            コラム：アフィリエイトを、わかりやすく。
          </h2>
          <p className="font-bold text-sm md:text-base text-gray-600 leading-relaxed">
            アフィリエイトとは？仕組みと始め方をわかりやすく解説——仕組み、ほかの広告との違い、始め方4ステップ。
          </p>
          <span className="inline-block mt-6 font-black text-base text-[var(--blue)]">
            コラムを読む →
          </span>
        </Link>
      </div>
    </section>
    <CtaBanner onAdvertiserClick={onAdvertiserClick} dark heading="一緒に、始めませんか。" />
  </>
);

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  useSeo();
  // ページ遷移アニメーション中は、切り替え前のページを表示し続ける
  const [displayLocation, setDisplayLocation] = useState(location);

  // URLが変わったら、ワイプ演出の後で表示ページを切り替え、トップへスクロールする
  useEffect(() => {
    if (location.pathname === displayLocation.pathname) return;
    setIsTransitioning(true);
    const t1 = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      setDisplayLocation(location);
      const t2 = setTimeout(() => setIsTransitioning(false), 150);
      return () => clearTimeout(t2);
    }, 450);
    return () => clearTimeout(t1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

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
  }, [displayLocation.pathname]);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const goContact = () => navigate('/contact');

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
      <Navbar onJoinClick={openModal} />

      <main className={`${isTransitioning ? 'opacity-0' : 'opacity-100'} transition-opacity duration-200 relative z-10`}>
        <Routes location={displayLocation}>
          <Route path="/" element={<HomePage onAdvertiserClick={goContact} />} />
          <Route path="/company" element={<CompanyPage />} />
          <Route path="/vision" element={<VisionPage />} />
          <Route path="/guide" element={<GuidePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/column" element={<ColumnList />} />
          <Route path="/column/:slug" element={<ColumnArticle />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

      <ContactModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
};

export default App;
