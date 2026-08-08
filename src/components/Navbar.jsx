import { useContext, useEffect, useState } from 'react';
import { LanguageContext } from '../LanguageContext';

const Navbar = ({ onOpenApplyModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const { language, toggleLanguage } = useContext(LanguageContext);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const content = {
    EN: {
      menu: [
        { label: "Home", href: "#" },
        { label: "About the Show", href: "#about" },
        { label: "Craft Categories", href: "#crafts" },
        { label: "Be a Contestant", href: "#contest" },
        { label: "Partner With Us", href: "#sponsor" },
        { label: "Contact Us", href: "#footer" }
      ],
      btnApply: "Apply Now",
      btnSponsor: "Sponsor Us"
    },
    NP: {
      menu: [
        { label: "गृहपृष्ठ (Home)", href: "#" },
        { label: "कार्यक्रमको बारेमा (About)", href: "#about" },
        { label: "शिल्प कलाहरू (Crafts)", href: "#crafts" },
        { label: "प्रतिस्पर्धी बन्नुहोस् (Contestant)", href: "#contest" },
        { label: "हाम्रा साझेदारहरू (Partner)", href: "#sponsor" },
        { label: "सम्पर्क (Contact)", href: "#footer" }
      ],
      btnApply: "अडिसन दिनुहोस् (Apply Now)",
      btnSponsor: "प्रायोजन गर्नुहोस् (Sponsor Us)"
    }
  };

  const t = content[language];

  return (
    <>
      <nav id="nav" className={scrolled ? 'scrolled' : ''}>
        <div className="wrap navbar">
          <a href="#" className="logo">
            <span className="mk"><svg><use href="#loom-mark"/></svg></span>
            <span className="txt"><span className="n">TRADITION</span><span className="t">Serve International</span></span>
          </a>
          
          <ul className="navlinks desktop-nav">
            {t.menu.slice(1, 5).map((item, i) => (
              <li key={i}><a href={item.href}>{item.label}</a></li>
            ))}
            <li>
              <button onClick={toggleLanguage} className="lang-toggle-btn">
                {language === 'EN' ? 'NP' : 'EN'}
              </button>
            </li>
            <li className="cta-li" style={{display: "flex", gap: "10px"}}>
              <a href="#sponsor" className="cta" style={{background: "transparent", border: "1px solid var(--marigold)", color: "var(--marigold)"}}>{t.btnSponsor}</a>
              <button onClick={onOpenApplyModal} className="cta" style={{border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: '14px', fontWeight: 'bold'}}>{t.btnApply}</button>
            </li>
          </ul>
        </div>
      </nav>

      {/* App-Like Mobile Bottom Navigation */}
      <div className="mobile-dock">
        <a href="#about" className="dock-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          Show
        </a>
        <a href="#crafts" className="dock-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
          Crafts
        </a>
        <button onClick={onOpenApplyModal} className="dock-btn active" style={{background: 'transparent', border: 'none', color: 'inherit'}}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5c-2.2 0-4 1.8-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>
          Apply
        </button>
        <button onClick={toggleLanguage} className="dock-btn" style={{background: 'transparent', border: 'none'}}>
          <span className="bn-lang">{language === 'EN' ? 'NP' : 'EN'}</span>
          Lang
        </button>
      </div>
    </>
  );
};

export default Navbar;
