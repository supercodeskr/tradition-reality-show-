import { useContext } from 'react';
import { LanguageContext } from '../LanguageContext';

const Contestant = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    EN: {
      title: "Are you ready to be Nepal’s next 'Traditional Entrepreneur'?",
      p: "Do you have ancestral skills? Do you dream of turning your handicraft into a modern brand and introducing it to the global market? Then TRADITION is the right platform for you. Apply today for the audition with your art and products.",
      eligibilityTitle: "Eligibility:",
      e1: "Any individual or group involved in traditional Nepali handicrafts or products.",
      e2: "Anyone eager to transform their skills into a business.",
      btn: "Apply for Audition"
    },
    NP: {
      title: "के तपाईं नेपालको अर्को 'परम्परागत उद्यमी' बन्न तयार हुनुहुन्छ?",
      p: "तपाईंसँग पुर्ख्यौली सीप छ? आफ्नो हस्तकलालाई आधुनिक ब्रान्ड बनाएर विश्व बजारमा चिनाउने सपना छ? त्यसोभए TRADITION तपाईंको लागि सही मञ्च हो। आजै आफ्नो कला र उत्पादनसहित अडिसनको लागि आवेदन दिनुहोस्।",
      eligibilityTitle: "योग्यता:",
      e1: "कुनै पनि परम्परागत नेपाली हस्तकला वा उत्पादनमा संलग्न व्यक्ति वा समूह।",
      e2: "आफ्नो सीपलाई व्यवसायमा ढाल्न चाहने जो-कोही।",
      btn: "अडिसन फारम भर्नुहोस्"
    }
  };

  const t = content[language];

  return (
    <section id="contest" style={{
      background: 'linear-gradient(to bottom, var(--ink), #161010)', 
      color: 'var(--cream)', 
      padding: '120px 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative background glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '100%', height: '100%', background: 'radial-gradient(circle, rgba(185,28,28,0.08) 0%, transparent 60%)',
        pointerEvents: 'none', zIndex: 0
      }}></div>

      <div className="wrap" style={{textAlign: 'center', maxWidth: '800px', position: 'relative', zIndex: 1}}>
        <div className="eyebrow" style={{justifyContent: 'center'}}>{t.btn}</div>
        <h2 className="stitle rv" style={{fontSize: 'clamp(32px, 5vw, 48px)', marginBottom: '32px', color: 'var(--cream)', lineHeight: '1.2'}}>{t.title}</h2>
        <p className="rv" style={{fontSize: '18px', lineHeight: '1.8', color: 'rgba(255,255,255,0.7)', marginBottom: '60px'}}>
          {t.p}
        </p>
        
        <div className="rv" style={{
          background: 'rgba(0,0,0,0.4)', 
          padding: '50px', 
          borderRadius: '24px', 
          border: '1px solid rgba(255,255,255,0.05)',
          backdropFilter: 'blur(10px)',
          textAlign: 'left', 
          marginBottom: '50px'
        }}>
          <h4 style={{fontSize: '22px', marginBottom: '24px', color: 'var(--marigold)', fontWeight: '600'}}>{t.eligibilityTitle}</h4>
          <ul style={{listStyle: 'none', padding: 0}}>
            <li style={{marginBottom: '20px', fontSize: '17px', color: 'rgba(255,255,255,0.85)', display: 'flex', gap: '16px', alignItems: 'flex-start'}}>
              <span style={{color: 'var(--marigold)', fontSize: '20px', lineHeight: '1.2'}}>◆</span> 
              <span style={{lineHeight: '1.6'}}>{t.e1}</span>
            </li>
            <li style={{fontSize: '17px', color: 'rgba(255,255,255,0.85)', display: 'flex', gap: '16px', alignItems: 'flex-start'}}>
              <span style={{color: 'var(--marigold)', fontSize: '20px', lineHeight: '1.2'}}>◆</span> 
              <span style={{lineHeight: '1.6'}}>{t.e2}</span>
            </li>
          </ul>
        </div>

        <a href="#register" className="btn rv" style={{
          background: 'linear-gradient(45deg, var(--marigold), #d97706)',
          color: 'var(--ink)',
          fontSize: '16px',
          fontWeight: '700',
          padding: '16px 36px',
          boxShadow: '0 10px 30px rgba(245, 158, 11, 0.3)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          {t.btn}
          <span style={{fontSize: '20px'}}>→</span>
        </a>
      </div>
    </section>
  );
};

export default Contestant;
