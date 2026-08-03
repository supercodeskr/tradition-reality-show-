import { useEffect, useState, useContext } from 'react';
import { LanguageProvider, LanguageContext } from './LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CraftCategories from './components/CraftCategories';
import Journey from './components/Journey';
import Partner from './components/Partner';
import Contestant from './components/Contestant';
import Team from './components/Team';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import AdminDashboard from './components/AdminDashboard';

// Create a wrapper component to consume context
const MainApp = () => {
  const { language } = useContext(LanguageContext);
  
  return (
    <div className={language === 'NP' ? 'lang-np' : ''}>
      <Preloader />
      
      {/* Dhaka Theme Top Bar */}
      <div style={{
        height: '4px',
        width: '100%',
        background: 'linear-gradient(90deg, #B91C1C, #111827, #F9FAFB, #B91C1C, #F59E0B, #111827, #B91C1C)',
        backgroundSize: '300% 300%',
        animation: 'dhaka-glow 12s ease-in-out infinite',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 9999
      }}></div>
      
      {/* LOGO MARK (reused) */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <symbol id="loom-mark" viewBox="0 0 36 36">
          <rect x="1.5" y="1.5" width="33" height="33" rx="7" fill="none" stroke="var(--marigold)" strokeWidth="2"/>
          <line x1="11" y1="7" x2="11" y2="29" stroke="var(--marigold)" strokeWidth="2" strokeLinecap="round"/>
          <line x1="18" y1="7" x2="18" y2="29" stroke="var(--marigold)" strokeWidth="2" strokeLinecap="round"/>
          <line x1="25" y1="7" x2="25" y2="29" stroke="var(--marigold)" strokeWidth="2" strokeLinecap="round"/>
          <line x1="7" y1="14" x2="29" y2="14" stroke="var(--madder)" strokeWidth="2.4" strokeLinecap="round"/>
          <line x1="7" y1="22" x2="29" y2="22" stroke="var(--madder)" strokeWidth="2.4" strokeLinecap="round"/>
        </symbol>
      </svg>

      <Navbar />
      <Hero />
      <About />
      <CraftCategories />
      <Journey />
      <Partner />
      <Contestant />
      <Team />
      <Footer />
    </div>
  );
};

function App() {
  const [isAdmin, setIsAdmin] = useState(window.location.hash === '#/admin');

  useEffect(() => {
    const handleHash = () => setIsAdmin(window.location.hash === '#/admin');
    window.addEventListener('hashchange', handleHash);

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    const elements = document.querySelectorAll('.rv');
    elements.forEach((el) => io.observe(el));
    
    return () => {
      window.removeEventListener('hashchange', handleHash);
      elements.forEach((el) => io.unobserve(el));
    };
  }, []);

  if (isAdmin) {
    return <AdminDashboard />;
  }

  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
}

export default App;
