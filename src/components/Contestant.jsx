import { useContext } from "react";
import { LanguageContext } from "../LanguageContext";

const Contestant = ({ onOpenApplyModal }) => {
  const { language } = useContext(LanguageContext);

  const content = {
    EN: {
      title: "Are you ready to be Nepal's next 'Traditional Entrepreneur'?",
      p: "Do you have ancestral skills? Do you dream of turning your handicraft into a modern brand and introducing it to the global market? Then TRADITION is the right platform for you. Apply today for the audition with your art and products.",
      prizeTitle: "Eligibility:",
      p1: "Any individual or group involved in traditional Nepali handicrafts or products.",
      p2: "Anyone eager to transform their skills into a business.",
      btn: "Apply for Audition"
    },
    NP: {
      title: "के तपाईं नेपालको अर्को 'परम्परागत उद्यमी' बन्न तयार हुनुहुन्छ?",
      p: "तपाईंसँग पुर्ख्यौली सीप छ? आफ्नो हस्तकलालाई आधुनिक ब्रान्ड बनाएर विश्व बजारमा चिनाउने सपना छ? त्यसोभए TRADITION तपाईंको लागि सही मञ्च हो। आजै आफ्नो कला र उत्पादनसहित अडिसनको लागि आवेदन दिनुहोस्।",
      prizeTitle: "योग्यता:",
      p1: "कुनै पनि परम्परागत नेपाली हस्तकला वा उत्पादनमा संलग्न व्यक्ति वा समूह।",
      p2: "आफ्नो सीपलाई व्यवसायमा ढाल्न चाहने जो-कोही।",
      btn: "अडिसन फारम भर्नुहोस्"
    }
  };

  const t = content[language];

  return (
    <section id="contest" style={{
      background: "var(--cream)", 
      color: "var(--ink)", 
      padding: "120px 0",
      position: "relative",
      overflow: "hidden"
    }}>
      <div style={{
        position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
        width: "100%", height: "100%", background: "radial-gradient(circle, rgba(160,31,40,0.05) 0%, transparent 60%)",
        pointerEvents: "none", zIndex: 0
      }}></div>

      <div className="wrap" style={{textAlign: "center", maxWidth: "900px", position: "relative", zIndex: 1}}>
        <div className="eyebrow" style={{justifyContent: "center", color: "var(--madder)", borderColor: "rgba(160,31,40, 0.2)"}}>The Ultimate Reward</div>
        <h2 className="stitle rv" style={{fontSize: "clamp(36px, 5vw, 56px)", marginBottom: "24px", color: "var(--ink)", lineHeight: "1.2"}}>{t.title}</h2>
        <p className="rv" style={{fontSize: "20px", lineHeight: "1.8", color: "var(--muted)", marginBottom: "60px", maxWidth: "700px", margin: "0 auto 60px"}}>
          {t.p}
        </p>
        
        <div className="rv" style={{
          background: "#ffffff", 
          padding: "50px", 
          borderRadius: "24px", 
          border: "1px solid rgba(160,31,40, 0.1)",
          marginBottom: "60px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.05)"
        }}>
          <h4 style={{fontSize: "24px", marginBottom: "32px", color: "var(--ink)", fontWeight: "600"}}>{t.prizeTitle}</h4>
          
          <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", textAlign: "left"}}>
            {[t.p1, t.p2].map((prize, index) => (
              <div key={index} style={{display: "flex", gap: "16px", alignItems: "center", background: "var(--cream2)", padding: "16px 20px", borderRadius: "12px"}}>
                <div style={{width: "32px", height: "32px", background: "var(--madder)", color: "#ffffff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold"}}>
                  {index + 1}
                </div>
                <span style={{color: "var(--ink)", fontSize: "16px", fontWeight: "500"}}>{prize}</span>
              </div>
            ))}
          </div>
        </div>

        {/* High-Conversion Marketing CTA */}
        <div className="rv" style={{display: "inline-block", position: "relative"}}>
          <div style={{
            position: "absolute", top: "-10px", right: "-20px", background: "#ef4444", color: "#fff", 
            fontSize: "12px", fontWeight: "bold", padding: "4px 12px", borderRadius: "20px", 
            textTransform: "uppercase", letterSpacing: "1px", animation: "pulse 2s infinite"
          }}>
            Limited Slots
          </div>
          <button onClick={onOpenApplyModal} className="btn" style={{
            background: "linear-gradient(45deg, var(--madder), #d93841)",
            border: "none",
            cursor: "pointer",
            color: "#ffffff",
            fontSize: "20px",
            fontWeight: "800",
            fontFamily: "inherit",
            padding: "24px 56px",
            boxShadow: "0 15px 40px rgba(185, 28, 28, 0.4)",
            display: "inline-flex",
            alignItems: "center",
            gap: "16px",
            borderRadius: "50px",
            textTransform: "uppercase",
            letterSpacing: "2px",
            transition: "transform 0.3s, box-shadow 0.3s"
          }} onMouseOver={(e) => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 20px 50px rgba(185, 28, 28, 0.6)"; }} onMouseOut={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 15px 40px rgba(185, 28, 28, 0.4)"; }}>
            {t.btn}
            <span style={{fontSize: "28px"}}>→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contestant;
