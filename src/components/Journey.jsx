import { useContext, useState } from "react";
import { LanguageContext } from "../LanguageContext";
import { motion } from "framer-motion";

const Journey = () => {
  const { language } = useContext(LanguageContext);
  const [activeStep, setActiveStep] = useState(0);

  const content = {
    EN: {
      kick: "The 10-Episode Roadmap",
      title1: "From Audition to",
      title2: "The Crown",
      steps: [
        { phase: "Act I: Discovery (Ep 1-3)", title: "Nationwide Auditions", desc: "Artisans from across Nepal present their craft to secure one of the coveted Top 12 spots." },
        { phase: "Act II: Competition (Ep 4-7)", title: "The Challenges", desc: "Intense weekly challenges testing signature skill, innovation, brand building, and live market sales." },
        { phase: "Act III: Elevation (Ep 8-9)", title: "Community & Pitch", desc: "The semi-finalists prove their community impact and pitch their ultimate business model." },
        { phase: "Act IV: Triumph (Ep 10)", title: "The Grand Finale", desc: "The nation crowns Nepal's Best Traditional Entrepreneur." }
      ]
    },
    NP: {
      kick: "१०-एपिसोडको रोडम्याप",
      title1: "अडिसनदेखि",
      title2: "ताजसम्म",
      steps: [
        { phase: "Act I: Discovery (Ep 1-3)", title: "देशव्यापी अडिसन", desc: "नेपालभरिका शिल्पीहरूले उत्कृष्ट १२ मा पर्न आफ्नो कला प्रस्तुत गर्नेछन्।" },
        { phase: "Act II: Competition (Ep 4-7)", title: "चुनौतीहरू (Challenges)", desc: "सीप, नवीनता, ब्रान्डिङ र बजार परीक्षणका साप्ताहिक कडा चुनौतीहरू।" },
        { phase: "Act III: Elevation (Ep 8-9)", title: "समुदाय र लगानी पिच", desc: "सेमी-फाइनलिस्टहरूले सामुदायिक प्रभाव प्रमाणित गर्दै आफ्नो अन्तिम व्यापारिक मोडल प्रस्तुत गर्नेछन्।" },
        { phase: "Act IV: Triumph (Ep 10)", title: "ग्रान्ड फिनाले (Grand Finale)", desc: "राष्ट्रले नेपालको उत्कृष्ट परम्परागत उद्यमीलाई ताज पहिर्याउनेछ।" }
      ]
    }
  };

  const t = content[language];

  return (
    <section id="journey" style={{background: "#ffffff", padding: "140px 0", overflow: "hidden"}}>
      <div className="wrap">
        <div className="rv" style={{textAlign: "center", marginBottom: "80px"}}>
          <span className="kick" style={{color: "var(--marigold)"}}>{t.kick}</span>
          <h2 className="stitle" style={{color: "var(--ink)"}}>{t.title1} <span className="hl" style={{color: "var(--madder)"}}>{t.title2}</span></h2>
        </div>
        
        {/* Interactive Timeline */}
        <div className="rv" style={{display: "flex", flexDirection: "column", gap: "20px", maxWidth: "1000px", margin: "0 auto"}}>
          {t.steps.map((item, i) => (
            <motion.div 
              key={i}
              onHoverStart={() => setActiveStep(i)}
              onClick={() => setActiveStep(i)}
              animate={{
                background: activeStep === i ? "var(--madder)" : "var(--cream2)",
                color: activeStep === i ? "#ffffff" : "var(--ink)",
                scale: activeStep === i ? 1.02 : 1
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{
                borderRadius: "20px", padding: "32px 40px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: "40px",
                boxShadow: activeStep === i ? "0 20px 40px rgba(160,31,40,0.3)" : "none",
                border: "1px solid",
                borderColor: activeStep === i ? "transparent" : "rgba(160,31,40,0.1)"
              }}
            >
              <div style={{
                fontSize: "64px", fontWeight: "900", opacity: 0.1,
                color: activeStep === i ? "#ffffff" : "var(--madder)",
                transition: "color 0.4s"
              }}>
                0{i + 1}
              </div>
              
              <div style={{flex: 1}}>
                <div style={{
                  color: activeStep === i ? "var(--marigold)" : "var(--madder)",
                  fontWeight: "bold", fontSize: "14px", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "8px",
                  transition: "color 0.4s"
                }}>
                  {item.phase}
                </div>
                <h3 style={{fontSize: "28px", marginBottom: "12px", transition: "color 0.4s"}}>{item.title}</h3>
                
                <motion.div
                  initial={false}
                  animate={{ height: activeStep === i ? "auto" : 0, opacity: activeStep === i ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                  style={{overflow: "hidden"}}
                >
                  <p style={{
                    color: activeStep === i ? "rgba(255,255,255,0.9)" : "var(--muted)",
                    lineHeight: "1.7", fontSize: "16px", marginTop: "12px"
                  }}>
                    {item.desc}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
