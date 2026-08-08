import { useContext, useState } from "react";
import { LanguageContext } from "../LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, TrendingUp, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

const Team = () => {
  const { language } = useContext(LanguageContext);
  const [currentIndex, setCurrentIndex] = useState(0);

  const content = {
    EN: {
      title: "Organizers & Production Team",
      kick: "The Panel",
      jTitle: "Meet The Judges",
      j1: "The Heritage Guardian",
      j1d: "Focused on cultural significance, authenticity, and the deep roots of traditional arts.",
      j2: "The Business Mind",
      j2d: "Focused on viability, scalability, profit, and the international market potential.",
      j3: "The Brand Architect",
      j3d: "Focused on visual appeal, packaging, storytelling, and modern relevance.",
      prodTitle: "Production Company",
      company: "Serve International Pvt. Ltd.",
      desc: "We are an organization dedicated to Nepali art, culture, and media production. Our goal is to create high-quality and meaningful content in Nepali media.",
      rk: "R.K. Sunar - Creator & Executive Producer",
      deepak: "Deepak Nepali - Director"
    },
    NP: {
      title: "आयोजक तथा निर्माण टोली",
      kick: "निर्णायक मण्डल",
      jTitle: "हाम्रा निर्णायकहरू",
      j1: "सम्पदा रक्षक (The Heritage Guardian)",
      j1d: "सांस्कृतिक महत्त्व, प्रामाणिकता र परम्परागत कलाको गहिरो जरामा केन्द्रित।",
      j2: "व्यावसायिक दृष्टिकोण (The Business Mind)",
      j2d: "व्यवहार्यता, स्केलेबिलिटी, नाफा र अन्तर्राष्ट्रिय बजार सम्भावनामा केन्द्रित।",
      j3: "ब्रान्ड रणनीतिकार (The Brand Architect)",
      j3d: "दृश्य आकर्षण, प्याकेजिङ, कथाकथन र आधुनिक सान्दर्भिकतामा केन्द्रित।",
      prodTitle: "निर्माता कम्पनी",
      company: "सर्भ इन्टरनेशनल प्रा.लि. (Serve International Pvt. Ltd.)",
      desc: "हामी नेपाली कला, संस्कृति र मिडिया उत्पादनमा समर्पित संस्था हौं। हाम्रो लक्ष्य नेपाली मिडियामा गुणस्तरीय र अर्थपूर्ण कन्टेन्ट निर्माण गर्नु हो।",
      rk: "आर.के. सुनार (R.K. Sunar) - सिर्जनाकर्ता तथा कार्यकारी निर्माता",
      deepak: "दीपक नेपाली (Deepak Nepali) - निर्देशक"
    }
  };

  const t = content[language];

  const judges = [
    { role: t.j1, desc: t.j1d, icon: <ShieldCheck size={48} strokeWidth={1.5} /> },
    { role: t.j2, desc: t.j2d, icon: <TrendingUp size={48} strokeWidth={1.5} /> },
    { role: t.j3, desc: t.j3d, icon: <Sparkles size={48} strokeWidth={1.5} /> }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % judges.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + judges.length) % judges.length);
  };

  return (
    <section id="team" style={{background: "var(--cream2)", color: "var(--ink)", padding: "120px 0"}}>
      <div className="wrap">
        
        {/* Judges Section (Carousel) */}
        <div className="rv" style={{textAlign: "center", marginBottom: "60px"}}>
          <span className="kick" style={{color: "var(--madder)"}}>{t.kick}</span>
          <h2 className="stitle" style={{color: "var(--ink)", marginBottom: "40px"}}>{t.jTitle}</h2>
        </div>

        <div className="carousel-container rv" style={{position: 'relative', maxWidth: '600px', margin: '0 auto 100px', padding: '0 50px'}}>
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
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                style={{
                  background: '#ffffff', 
                  border: '1px solid rgba(160, 31, 40, 0.1)',
                  padding: '50px 40px',
                  borderRadius: '20px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                  textAlign: 'center'
                }}
              >
                <div style={{color: "var(--marigold)", marginBottom: "24px", display: "flex", justifyContent: "center"}}>
                  {judges[currentIndex].icon}
                </div>
                <h3 style={{fontSize: "24px", marginBottom: "16px", color: "var(--madder)", fontWeight: "700"}}>{judges[currentIndex].role}</h3>
                <p style={{color: "var(--muted)", lineHeight: "1.7", fontSize: "16px"}}>{judges[currentIndex].desc}</p>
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
            {judges.map((_, idx) => (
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

        {/* Production Team Section */}
        <div className="rv" style={{textAlign: "center", borderTop: "1px solid rgba(160,31,40,0.1)", paddingTop: "80px"}}>
          <h2 className="stitle" style={{color: "var(--ink)", marginBottom: "30px"}}>{t.title}</h2>
          <h4 style={{fontSize: "20px", color: "var(--muted)", marginBottom: "16px", textTransform: "uppercase", letterSpacing: "2px"}}>{t.prodTitle}</h4>
          <h3 style={{fontSize: "28px", color: "var(--madder)", marginBottom: "20px", fontWeight: "bold"}}>{t.company}</h3>
          <p style={{maxWidth: "700px", margin: "0 auto 40px", fontSize: "16px", color: "var(--muted)", lineHeight: "1.8"}}>{t.desc}</p>
          
          <div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "40px"}}>
            <div style={{background: "#fff", padding: "24px 40px", borderRadius: "16px", border: "1px solid rgba(160,31,40,0.1)", boxShadow: "0 10px 30px rgba(0,0,0,0.03)"}}>
              <p style={{fontSize: "20px", fontWeight: "bold", color: "var(--ink)", marginBottom: "8px"}}>{t.rk.split(" - ")[0]}</p>
              <p style={{color: "var(--marigold)", fontWeight: "600", textTransform: "uppercase", fontSize: "14px", letterSpacing: "1px"}}>{t.rk.split(" - ")[1]}</p>
            </div>
            <div style={{background: "#fff", padding: "24px 40px", borderRadius: "16px", border: "1px solid rgba(160,31,40,0.1)", boxShadow: "0 10px 30px rgba(0,0,0,0.03)"}}>
              <p style={{fontSize: "20px", fontWeight: "bold", color: "var(--ink)", marginBottom: "8px"}}>{t.deepak.split(" - ")[0]}</p>
              <p style={{color: "var(--marigold)", fontWeight: "600", textTransform: "uppercase", fontSize: "14px", letterSpacing: "1px"}}>{t.deepak.split(" - ")[1]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
