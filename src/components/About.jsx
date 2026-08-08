import { useContext, useState } from 'react';
import { LanguageContext } from '../LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const About = () => {
  const { language } = useContext(LanguageContext);
  const [currentIndex, setCurrentIndex] = useState(0);

  const content = {
    EN: {
      title: "What is TRADITION?",
      p1: "TRADITION is not just a television program; it is a movement to elevate Nepal’s traditional handicrafts, heritage businesses, and rural entrepreneurs to national and international platforms.",
      p2: "The deep identity of Nepal is kept alive in the hands of weavers, potters, metalsmiths, painters, and instrument makers. However, they lack market access, branding, and a national stage. Over the course of 10 weeks, artisans from across the country will face challenges in art, branding, and market testing. In the end, one will be crowned— \"Nepal's Best Traditional Entrepreneur\"!",
      pillarsTitle: "Our 5 Core Pillars",
      pillars: [
        { title: "Heritage", desc: "Respecting and preserving Nepal's traditional knowledge." },
        { title: "Enterprise", desc: "Transforming skills into sustainable and profitable businesses." },
        { title: "Innovation", desc: "Developing products and designs suited for the modern market." },
        { title: "Tourism", desc: "Connecting artisan communities with cultural tourism." },
        { title: "Dignity", desc: "Bestowing national honor upon artisans and local producers." }
      ]
    },
    NP: {
      title: "TRADITION के हो?",
      p1: "TRADITION केवल एउटा टेलिभिजन कार्यक्रम होइन; यो नेपालको परम्परागत हस्तकला, सम्पदा व्यवसाय र ग्रामीण उद्यमीहरूलाई राष्ट्रिय तथा अन्तर्राष्ट्रिय मञ्चमा पुर्याउने एक अभियान हो।",
      p2: "बुनकर, कुमाल, धातुकर्मी, चित्रकार, र वाद्ययन्त्र निर्माताका हातमा नेपालको गहिरो पहिचान जीवित छ। तर उनीहरूसँग बजार पहुँच र ब्रान्डिङको कमी छ। १० हप्तासम्म चल्ने यस रियालिटी प्रतिस्पर्धामा देशभरका शिल्पीहरूले आफ्नो कला, ब्रान्डिङ, र बजार परीक्षणका चुनौतीहरूको सामना गर्नेछन्। अन्तमा, एक जनाले जित्नेछन्— \"नेपालको उत्कृष्ट परम्परागत उद्यमी\" को ताज!",
      pillarsTitle: "हाम्रा ५ मुख्य आधारस्तम्भहरू (Our Pillars):",
      pillars: [
        { title: "सम्पदा (Heritage)", desc: "नेपालको परम्परागत ज्ञानको सम्मान र संरक्षण।" },
        { title: "उद्यम (Enterprise)", desc: "सीपलाई दिगो र नाफामूलक व्यवसायमा रूपान्तरण।" },
        { title: "नवीनता (Innovation)", desc: "आधुनिक बजारअनुकूल उत्पादन र डिजाइन विकास।" },
        { title: "पर्यटन (Tourism)", desc: "शिल्प समुदायलाई सांस्कृतिक पर्यटनसँग जोड्ने।" },
        { title: "गरिमा (Dignity)", desc: "शिल्पी र स्थानीय उत्पादकलाई राष्ट्रिय सम्मान दिने।" }
      ]
    }
  };

  const t = content[language];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % t.pillars.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + t.pillars.length) % t.pillars.length);
  };

  return (
    <section id="about" style={{background: 'var(--cream)', color: 'var(--ink)', padding: '120px 0'}}>
      <div className="wrap">
        <div style={{textAlign: 'center', maxWidth: '800px', margin: '0 auto 80px'}}>
          <div className="eyebrow" style={{justifyContent: 'center', color: 'var(--madder)', borderColor: 'rgba(160, 31, 40, 0.2)'}}>{t.title}</div>
          <h2 className="stitle rv" style={{fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--ink)', lineHeight: '1.4', marginBottom: '32px'}}>{t.p1}</h2>
          <p className="rv" style={{fontSize: '16px', color: 'var(--muted)', lineHeight: '1.8'}}>{t.p2}</p>
        </div>
        
        <h3 className="stitle rv" style={{textAlign: 'center', color: 'var(--madder)', fontSize: '24px', marginBottom: '40px'}}>{t.pillarsTitle}</h3>
        
        <div className="carousel-container rv" style={{position: 'relative', maxWidth: '600px', margin: '0 auto', padding: '0 50px'}}>
          <button onClick={prevSlide} style={{
            position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)',
            background: '#ffffff', border: '1px solid rgba(160,31,40,0.2)', borderRadius: '50%',
            width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'var(--madder)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', zIndex: 2
          }}>
            <ChevronLeft size={20} />
          </button>

          <div style={{overflow: 'hidden', borderRadius: '20px'}}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                style={{
                  background: '#ffffff', 
                  border: '1px solid rgba(160, 31, 40, 0.1)',
                  padding: '50px 40px',
                  borderRadius: '20px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
                  textAlign: 'center'
                }}
              >
                <div style={{
                  width: '50px', height: '50px', background: 'var(--marigold)', color: '#fff', 
                  borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  fontSize: '20px', fontWeight: 'bold', margin: '0 auto 24px'
                }}>
                  {currentIndex + 1}
                </div>
                <h3 style={{fontSize: '24px', marginBottom: '16px', color: 'var(--ink)', fontWeight: '700'}}>{t.pillars[currentIndex].title}</h3>
                <p style={{color: 'var(--muted)', lineHeight: '1.7', fontSize: '16px'}}>{t.pillars[currentIndex].desc}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <button onClick={nextSlide} style={{
            position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)',
            background: '#ffffff', border: '1px solid rgba(160,31,40,0.2)', borderRadius: '50%',
            width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'var(--madder)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', zIndex: 2
          }}>
            <ChevronRight size={20} />
          </button>

          <div style={{display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '24px'}}>
            {t.pillars.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                style={{
                  width: currentIndex === idx ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  background: currentIndex === idx ? 'var(--madder)' : 'rgba(160,31,40,0.2)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
