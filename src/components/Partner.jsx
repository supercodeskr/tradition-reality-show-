import { useContext } from "react";
import { LanguageContext } from "../LanguageContext";

const Partner = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    EN: {
      title: "Partner With TRADITION",
      tagline: "Your Brand, Woven into Nepal's National Heritage",
      p: "TRADITION is an unprecedented Blue Ocean opportunity for high-impact brand visibility. Reach millions of households every weekend while aligning your brand with cultural preservation, youth entrepreneurship, and national pride.",
      reachTitle: "Unmatched National Reach",
      tv: "5 Crore+",
      tvSub: "Total TV Viewers (10 Episodes)",
      digital: "1 Crore+",
      digitalSub: "Digital Impressions",
      tiersTitle: "Sponsorship Opportunities",
      t1: "Title Sponsor",
      t2: "Powered By",
      t3: "Co-Sponsor",
      t4: "Associate Sponsor",
      btn: "Request Sponsorship Deck"
    },
    NP: {
      title: "TRADITION ??? ???????? ?????????",
      tagline: "??????? ???????, ??????? ????????? ????????? ?????? ????",
      p: "TRADITION ?? ????????? ???? ??????? (Visibility) ?? ???? ?? ????????? 'Blue Ocean' ???? ?????? ?????? ?????????? ???????, ???? ??????????, ? ????????? ??????? ??????? ?????????? ?????? ???? ??????????? ????? ?????????? ???????????",
      reachTitle: "??????? ????????? ?????",
      tv: "? ????+",
      tvSub: "???? ????? (?? ??????)",
      digital: "? ????+",
      digitalSub: "?????? ?????????",
      tiersTitle: "???????? ??????? (Sponsorship Tiers)",
      t1: "Title Sponsor",
      t2: "Powered By",
      t3: "Co-Sponsor",
      t4: "Associate Sponsor",
      btn: "???????? ???????? ?????? ?????????"
    }
  };

  const t = content[language];

  const glassStyle = {
    background: "rgba(28, 20, 16, 0.7)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    border: "1px solid rgba(232, 160, 42, 0.2)",
    borderRadius: "16px",
    padding: "32px",
    color: "var(--cream)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
  };

  return (
    <section id="sponsor" style={{background: "var(--ink)", color: "var(--cream)", padding: "120px 0", position: "relative", overflow: "hidden"}}>
      {/* Background motif */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.05,
        backgroundImage: "radial-gradient(circle at 12px 12px, var(--marigold) 2px, transparent 3px)",
        backgroundSize: "48px 48px", backgroundPosition: "0 0"
      }}></div>

      <div className="wrap" style={{position: "relative", zIndex: 2}}>
        <div style={{textAlign: "center", maxWidth: "800px", margin: "0 auto 60px"}} className="rv">
          <div className="eyebrow" style={{justifyContent: "center"}}>{t.reachTitle}</div>
          <h2 className="stitle" style={{color: "var(--marigold)", fontSize: "clamp(32px, 5vw, 48px)", marginBottom: "20px"}}>{t.title}</h2>
          <p style={{fontSize: "18px", color: "rgba(255,255,255,0.8)", lineHeight: "1.7"}}>{t.p}</p>
        </div>

        {/* Reach Metrics */}
        <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px", marginBottom: "80px"}} className="rv">
          <div style={glassStyle}>
            <h3 style={{fontSize: "48px", color: "var(--marigold)", fontWeight: "800", marginBottom: "8px"}}>{t.tv}</h3>
            <p style={{fontSize: "16px", color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "1px"}}>{t.tvSub}</p>
          </div>
          <div style={glassStyle}>
            <h3 style={{fontSize: "48px", color: "var(--marigold)", fontWeight: "800", marginBottom: "8px"}}>{t.digital}</h3>
            <p style={{fontSize: "16px", color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "1px"}}>{t.digitalSub}</p>
          </div>
        </div>

        {/* Sponsorship Tiers */}
        <div className="rv">
          <h3 style={{textAlign: "center", fontSize: "28px", color: "var(--cream)", marginBottom: "40px"}}>{t.tiersTitle}</h3>
          <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", marginBottom: "60px"}}>
            {[t.t1, t.t2, t.t3, t.t4].map((tier, i) => (
              <div key={i} style={{
                background: i === 0 ? "linear-gradient(135deg, rgba(232, 160, 42, 0.2), rgba(232, 160, 42, 0.05))" : "rgba(255,255,255,0.03)",
                border: i === 0 ? "1px solid var(--marigold)" : "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
                padding: "24px",
                textAlign: "center",
                transition: "transform 0.3s"
              }} onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-5px)"} onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}>
                <h4 style={{color: i === 0 ? "var(--marigold)" : "var(--cream)", fontSize: "18px", fontWeight: "600"}}>{tier}</h4>
              </div>
            ))}
          </div>
        </div>

        <div style={{textAlign: "center"}} className="rv">
          <a href="#" className="btn btn-gold">{t.btn}</a>
        </div>
      </div>
    </section>
  );
};

export default Partner;
