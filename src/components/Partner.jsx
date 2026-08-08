import { useContext } from "react";
import { LanguageContext } from "../LanguageContext";
import { Download, Globe, Handshake, TrendingUp } from "lucide-react";

const Partner = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    EN: {
      title: "Partner With Us / Diaspora Bridge",
      jTagline: "日本で築いた力を、ネパールの技と未来へ",
      jSub: "(The power built in Japan, invested in Nepal's skills and future)",
      sectionTitle: "The Opportunity for Diaspora Leadership",
      p: "This is a unique opportunity for Nepali entrepreneurs, business owners, and investors scattered across the globe, especially in Japan. By partnering with TRADITION, you don't just preserve Nepal's heritage, but you help build a commercial ecosystem to bring Nepali products to the international market (Made in Nepal for Japan/World).",
      benefitsTitle: "Benefits of Partnership:",
      b1: "High brand visibility on national television and digital platforms.",
      b2: "CSR and measurable social impact.",
      b3: "New trade routes for handmade Nepali products.",
      btn: "Download Sponsorship Deck"
    },
    NP: {
      title: "हाम्रा साझेदारहरू / डायस्पोरा कनेक्सन",
      jTagline: "日本で築いた力を、ネパールの技と未来へ",
      jSub: "(जापानमा बनाएको शक्ति, नेपालको सिप र भविष्यमा लगानी)",
      sectionTitle: "डायस्पोराले नेतृत्व गर्ने अवसर",
      p: "जापान लगायत विश्वभर छरिएर रहेका नेपाली उद्यमी, व्यवसायी र लगानीकर्ताहरूका लागि यो एउटा विशेष अवसर हो। TRADITION सँग जोडिँदा तपाईंले नेपालको सम्पदा संरक्षण मात्र गर्नुहुन्न, बरु नेपाली उत्पादनलाई अन्तर्राष्ट्रिय बजार (Made in Nepal for Japan/World) मा ल्याउने एउटा व्यावसायिक इकोसिस्टम तयार गर्नुहुनेछ।",
      benefitsTitle: "साझेदारीका फाइदाहरू:",
      b1: "राष्ट्रिय टेलिभिजन र डिजिटल प्लेटफर्ममा तपाईंको ब्रान्डको उच्च दृश्यता (Brand Visibility)।",
      b2: "सीएसआर (CSR) र मापनयोग्य सामाजिक प्रभाव।",
      b3: "हस्तनिर्मित नेपाली उत्पादनहरूको लागि नयाँ व्यापारिक मार्ग।",
      btn: "स्पोन्सरसिप प्रस्ताव डाउनलोड गर्नुहोस्"
    }
  };

  const t = content[language];

  const glassStyle = {
    background: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "20px",
    padding: "40px",
    color: "var(--cream)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
  };

  return (
    <section id="sponsor" style={{background: "var(--ink)", color: "var(--cream)", padding: "140px 0", position: "relative", overflow: "hidden"}}>
      <div style={{
        position: "absolute", top: "-10%", left: "-10%", width: "50%", height: "50%",
        background: "radial-gradient(circle, rgba(160,31,40,0.15) 0%, transparent 70%)", zIndex: 1
      }}></div>
      
      <div className="wrap" style={{position: "relative", zIndex: 2}}>
        <div style={{textAlign: "center", maxWidth: "900px", margin: "0 auto 80px"}} className="rv">
          <div className="eyebrow" style={{justifyContent: "center", color: "var(--cream)", borderColor: "rgba(255,255,255,0.2)"}}>{t.title}</div>
          <h2 className="stitle" style={{color: "var(--marigold)", fontSize: "clamp(32px, 5vw, 48px)", marginBottom: "30px"}}>{t.sectionTitle}</h2>
          
          <div style={{background: "rgba(232, 160, 42, 0.1)", border: "1px solid rgba(232, 160, 42, 0.3)", padding: "24px", borderRadius: "12px", marginBottom: "40px"}}>
            <h3 style={{fontSize: "28px", color: "var(--cream)", fontWeight: "bold", letterSpacing: "1px", marginBottom: "8px"}}>{t.jTagline}</h3>
            <p style={{color: "var(--marigold)", fontSize: "16px"}}>{t.jSub}</p>
          </div>
          
          <p style={{fontSize: "18px", color: "rgba(255,255,255,0.8)", lineHeight: "1.8"}}>{t.p}</p>
        </div>

        {/* Benefits Grid */}
        <div style={{marginBottom: "80px"}} className="rv">
          <h3 style={{textAlign: "center", fontSize: "24px", color: "var(--cream)", marginBottom: "40px"}}>{t.benefitsTitle}</h3>
          <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "30px"}}>
            <div style={glassStyle}>
              <Globe color="var(--marigold)" size={40} style={{marginBottom: "20px"}} />
              <p style={{fontSize: "18px", lineHeight: "1.6", fontWeight: "500"}}>{t.b1}</p>
            </div>
            <div style={glassStyle}>
              <Handshake color="var(--marigold)" size={40} style={{marginBottom: "20px"}} />
              <p style={{fontSize: "18px", lineHeight: "1.6", fontWeight: "500"}}>{t.b2}</p>
            </div>
            <div style={glassStyle}>
              <TrendingUp color="var(--marigold)" size={40} style={{marginBottom: "20px"}} />
              <p style={{fontSize: "18px", lineHeight: "1.6", fontWeight: "500"}}>{t.b3}</p>
            </div>
          </div>
        </div>

        <div style={{textAlign: "center"}} className="rv">
          <a href="#" className="btn btn-gold" style={{display: "inline-flex", alignItems: "center", gap: "12px", padding: "18px 40px", fontSize: "18px"}}>
            <Download size={20} />
            {t.btn}
          </a>
          <p style={{marginTop: "16px", color: "rgba(255,255,255,0.5)", fontSize: "14px"}}>PDF Format • 5MB</p>
        </div>
      </div>
    </section>
  );
};

export default Partner;
